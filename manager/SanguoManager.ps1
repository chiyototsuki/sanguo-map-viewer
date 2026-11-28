param(
    [ValidateSet('gui', 'status', 'start', 'stop', 'restart', 'xaml-check')]
    [string]$Action = 'gui',
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'

$ManagerDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$ProjectDir = Split-Path -Parent $ManagerDir
$Port       = 5173
$ServiceUrl = "http://localhost:$Port/"
$OutLog     = Join-Path $ManagerDir 'vite.log'
$ErrLog     = Join-Path $ManagerDir 'vite.err.log'

function Test-PortListeningFast {
    param([int]$CheckPort = 5173)
    try {
        $listeners = [System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners()
        foreach ($ep in $listeners) {
            if ($ep.Port -eq $CheckPort) { return $true }
        }
    } catch {}
    return $false
}

function Get-PortListenerPids {
    param([int]$CheckPort = 5173)
    if (-not (Test-PortListeningFast -CheckPort $CheckPort)) {
        return @()
    }
    $pids = New-Object System.Collections.Generic.List[int]
    try {
        $conns = Get-NetTCPConnection -LocalPort $CheckPort -State Listen -ErrorAction SilentlyContinue
        if ($conns) {
            foreach ($c in $conns) {
                if ($c.OwningProcess -gt 0 -and -not $pids.Contains([int]$c.OwningProcess)) {
                    $pids.Add([int]$c.OwningProcess)
                }
            }
        }
    } catch {}

    if ($pids.Count -eq 0) {
        try {
            $lines = & netstat.exe -ano 2>$null
            foreach ($line in $lines) {
                if ($line -match "^\s*TCP\s+\S+:$CheckPort\s+\S+\s+(LISTENING|\S+)\s+(\d+)\s*$") {
                    $p = [int]$Matches[2]
                    if ($p -gt 0 -and -not $pids.Contains($p)) {
                        $pids.Add($p)
                    }
                }
            }
        } catch {}
    }
    return $pids.ToArray()
}

function Stop-SanguoServiceSync {
    $pids = Get-PortListenerPids -CheckPort $Port
    foreach ($procId in $pids) {
        try {
            $psi = New-Object System.Diagnostics.ProcessStartInfo
            $psi.FileName = 'taskkill.exe'
            $psi.Arguments = "/F /T /PID $procId"
            $psi.CreateNoWindow = $true
            $psi.UseShellExecute = $false
            $psi.RedirectStandardOutput = $true
            $psi.RedirectStandardError = $true
            $proc = [System.Diagnostics.Process]::Start($psi)
            $proc.WaitForExit(4000) | Out-Null
        } catch {}
    }
    $deadline = [DateTime]::UtcNow.AddSeconds(5)
    while ([DateTime]::UtcNow -lt $deadline) {
        if (-not (Test-PortListeningFast -CheckPort $Port)) { break }
        Start-Sleep -Milliseconds 120
    }
}

function Ensure-NodeModules {
    $nmPath = Join-Path $ProjectDir 'node_modules'
    if (-not (Test-Path $nmPath)) {
        $psi = New-Object System.Diagnostics.ProcessStartInfo
        $psi.FileName = 'cmd.exe'
        $psi.Arguments = '/c npm install'
        $psi.WorkingDirectory = $ProjectDir
        $psi.CreateNoWindow = $true
        $psi.UseShellExecute = $false
        $p = [System.Diagnostics.Process]::Start($psi)
        $p.WaitForExit()
        if ($p.ExitCode -ne 0) {
            throw "npm install 失败 (ExitCode=$($p.ExitCode))"
        }
    }
}

function Start-ViteBackground {
    Ensure-NodeModules
    $runnerCmd = Join-Path $ManagerDir 'run-vite.cmd'
    if (-not (Test-Path $runnerCmd)) {
        $lines = "@echo off`r`ncd /d `"%~dp0..`"`r`nset CI=true`r`nnode `"node_modules\vite\bin\vite.js`" --port $Port --strictPort > `"%~dp0vite.log`" 2>&1`r`n"
        [System.IO.File]::WriteAllText($runnerCmd, $lines, [System.Text.Encoding]::ASCII)
    }
    $spawned = $false
    try {
        $startup = ([wmiclass]'Win32_ProcessStartup').CreateInstance()
        $startup.ShowWindow = 0
        $res = ([wmiclass]'Win32_Process').Create("cmd.exe /d /c `"$runnerCmd`"", $ProjectDir, $startup)
        if ($res.ReturnValue -eq 0 -and $res.ProcessId -gt 0) {
            $spawned = $true
        }
    } catch {}

    if (-not $spawned) {
        Start-Process -FilePath 'cmd.exe' -ArgumentList "/d /c `"$runnerCmd`"" -WorkingDirectory $ProjectDir -WindowStyle Hidden | Out-Null
    }
}

function Build-ManagerXaml {
    return @"
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="三国历史战略沙盘 · 服务管理器"
        Width="520" Height="400"
        WindowStartupLocation="CenterScreen"
        ResizeMode="CanMinimize"
        Background="#16120E"
        Foreground="#EFE4CC"
        FontFamily="Microsoft YaHei UI, Microsoft YaHei, SimSun">
    <Window.Resources>
        <Style x:Key="GoldActionBtn" TargetType="Button">
            <Setter Property="Foreground" Value="#FAF3E3"/>
            <Setter Property="FontWeight" Value="Bold"/>
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="Button">
                        <Border x:Name="Bd"
                                Background="{TemplateBinding Background}"
                                BorderBrush="{TemplateBinding BorderBrush}"
                                BorderThickness="1"
                                CornerRadius="5"
                                Padding="{TemplateBinding Padding}">
                            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
                        </Border>
                        <ControlTemplate.Triggers>
                            <Trigger Property="IsMouseOver" Value="True">
                                <Setter TargetName="Bd" Property="BorderBrush" Value="#F3D999"/>
                                <Setter TargetName="Bd" Property="Opacity" Value="0.93"/>
                            </Trigger>
                            <Trigger Property="IsPressed" Value="True">
                                <Setter TargetName="Bd" Property="Opacity" Value="0.80"/>
                            </Trigger>
                            <Trigger Property="IsEnabled" Value="False">
                                <Setter TargetName="Bd" Property="Opacity" Value="0.42"/>
                            </Trigger>
                        </ControlTemplate.Triggers>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>
    </Window.Resources>

    <Border Margin="10" Padding="14,11" Background="#1C1712" BorderBrush="#6E5631" BorderThickness="1" CornerRadius="6">
        <Grid>
            <Grid.RowDefinitions>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="*"/>
            </Grid.RowDefinitions>

            <!-- Row 0: Header -->
            <Grid Grid.Row="0" Margin="0,0,0,9">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="Auto"/>
                    <ColumnDefinition Width="*"/>
                </Grid.ColumnDefinitions>
                <Border Grid.Column="0" Width="36" Height="36" Background="#9E2B20" BorderBrush="#E0BE7B" BorderThickness="1.5" CornerRadius="5" Margin="0,0,10,0">
                    <TextBlock Text="三國" Foreground="#FAF0DA" FontFamily="Noto Serif SC, STZhongsong, SimSun" FontSize="14" FontWeight="Bold" HorizontalAlignment="Center" VerticalAlignment="Center"/>
                </Border>
                <StackPanel Grid.Column="1" VerticalAlignment="Center">
                    <TextBlock Text="三国历史战略沙盘 · 服务管理器" Foreground="#EBD094" FontFamily="Noto Serif SC, STZhongsong, Microsoft YaHei UI" FontSize="16" FontWeight="Bold"/>
                    <TextBlock Text="公元 180—280 百年疆域与战役考据图志 · 本地沙盘控制台" Foreground="#9B8A6D" FontSize="11" Margin="0,2,0,0"/>
                </StackPanel>
            </Grid>

            <!-- Row 1: Live Status Indicator -->
            <Border x:Name="StatusCard" Grid.Row="1" Margin="0,0,0,9" Padding="11,8" Background="#120E0B" BorderBrush="#4E3E25" BorderThickness="1" CornerRadius="5">
                <Grid>
                    <Grid.ColumnDefinitions>
                        <ColumnDefinition Width="*"/>
                        <ColumnDefinition Width="Auto"/>
                    </Grid.ColumnDefinitions>
                    <StackPanel Grid.Column="0" Orientation="Horizontal" VerticalAlignment="Center">
                        <TextBlock x:Name="StatusDot" Text="&#x25CB;" FontSize="14" FontWeight="Bold" Foreground="#8E7E63" VerticalAlignment="Center" Margin="0,0,7,0"/>
                        <TextBlock x:Name="StatusText" Text="正在检测端口 5173 状态..." FontSize="12.5" FontWeight="Bold" Foreground="#EFE4CC" VerticalAlignment="Center"/>
                    </StackPanel>
                    <Border Grid.Column="1" Padding="6,2" Background="#251E16" BorderBrush="#5C482A" BorderThickness="1" CornerRadius="3" VerticalAlignment="Center">
                        <TextBlock Text="PORT 5173" FontSize="10" FontWeight="Bold" Foreground="#C9A259"/>
                    </Border>
                </Grid>
            </Border>

            <!-- Row 2: Primary Start / Stop Buttons -->
            <Grid Grid.Row="2" Margin="0,0,0,7">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="10"/>
                    <ColumnDefinition Width="*"/>
                </Grid.ColumnDefinitions>
                <Button x:Name="BtnStart" Grid.Column="0" Height="38" FontSize="13.5"
                        Background="#236B48" BorderBrush="#65C493"
                        Style="{StaticResource GoldActionBtn}">
                    <TextBlock Text="&#x25B6;  一键开启服务"/>
                </Button>
                <Button x:Name="BtnStop" Grid.Column="2" Height="38" FontSize="13.5"
                        Background="#962E22" BorderBrush="#E07A6A"
                        Style="{StaticResource GoldActionBtn}">
                    <TextBlock Text="&#x25A0;  一键关闭服务"/>
                </Button>
            </Grid>

            <!-- Row 3: Utility Buttons -->
            <Grid Grid.Row="3" Margin="0,0,0,8">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="8"/>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="8"/>
                    <ColumnDefinition Width="*"/>
                </Grid.ColumnDefinitions>
                <Button x:Name="BtnBrowser" Grid.Column="0" Height="30" FontSize="12"
                        Background="#2D241B" BorderBrush="#7A6037"
                        Style="{StaticResource GoldActionBtn}">
                    <TextBlock Text="&#x1F310; 打开浏览器"/>
                </Button>
                <Button x:Name="BtnRestart" Grid.Column="2" Height="30" FontSize="12"
                        Background="#2D241B" BorderBrush="#7A6037"
                        Style="{StaticResource GoldActionBtn}">
                    <TextBlock Text="&#x21BB; 重启服务"/>
                </Button>
                <Button x:Name="BtnFolder" Grid.Column="4" Height="30" FontSize="12"
                        Background="#2D241B" BorderBrush="#7A6037"
                        Style="{StaticResource GoldActionBtn}">
                    <TextBlock Text="&#x1F4C2; 打开项目目录"/>
                </Button>
            </Grid>

            <!-- Row 4: Options Checkboxes -->
            <StackPanel Grid.Row="4" Margin="2,0,0,8">
                <CheckBox x:Name="ChkAutoBrowser" IsChecked="True" Foreground="#DFCFAE" FontSize="12" Margin="0,0,0,4">
                    <TextBlock Text="启动后自动打开浏览器 (http://localhost:5173/)" Foreground="#DFCFAE"/>
                </CheckBox>
                <CheckBox x:Name="ChkStopOnClose" IsChecked="False" Foreground="#DFCFAE" FontSize="12">
                    <TextBlock Text="关闭管理器窗口时同时停止后台服务" Foreground="#C4B393"/>
                </CheckBox>
            </StackPanel>

            <!-- Row 5: Live 3-Line Status/Log Footer -->
            <Border Grid.Row="5" Padding="8,5" Background="#100D0A" BorderBrush="#3B2E1D" BorderThickness="1" CornerRadius="4">
                <TextBlock x:Name="LogBox"
                           Text="准备就绪。"
                           Foreground="#B8A688"
                           FontSize="11"
                           LineHeight="16"
                           TextWrapping="Wrap"
                           VerticalAlignment="Top"/>
            </Border>
        </Grid>
    </Border>
</Window>
"@
}

# ==================== CLI Headless Modes ====================
if ($Action -notin @('gui', 'xaml-check')) {
    switch ($Action) {
        'xaml-check' {
            Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase
            $xaml = Build-ManagerXaml
            $win = [Windows.Markup.XamlReader]::Parse($xaml)
            $requiredNames = @('StatusDot','StatusText','BtnStart','BtnStop','BtnBrowser','BtnRestart','BtnFolder','ChkAutoBrowser','ChkStopOnClose','LogBox')
            foreach ($n in $requiredNames) {
                if ($null -eq $win.FindName($n)) {
                    throw "Missing WPF control: $n"
                }
            }
            Write-Output "XAML_OK: Title=$($win.Title) Width=$($win.Width) Height=$($win.Height) Controls=$($requiredNames.Count)"
            exit 0
        }
        'status' {
            $pids = Get-PortListenerPids -CheckPort $Port
            if ($pids.Count -gt 0) {
                Write-Output "STATUS: RUNNING PID=$($pids -join ',') URL=$ServiceUrl"
            } else {
                Write-Output "STATUS: STOPPED PORT=$Port"
            }
            exit 0
        }
        'stop' {
            Stop-SanguoServiceSync
            $pids = Get-PortListenerPids -CheckPort $Port
            if ($pids.Count -gt 0) {
                Write-Error "Failed to release port $Port (PIDs: $($pids -join ','))"
                exit 1
            }
            Write-Output "STOPPED: Port $Port released"
            exit 0
        }
        'start' {
            $pids = Get-PortListenerPids -CheckPort $Port
            if ($pids.Count -eq 0) {
                Start-ViteBackground
                $deadline = [DateTime]::UtcNow.AddSeconds(20)
                while ([DateTime]::UtcNow -lt $deadline) {
                    $pids = Get-PortListenerPids -CheckPort $Port
                    if ($pids.Count -gt 0) { break }
                    Start-Sleep -Milliseconds 250
                }
            }
            if ($pids.Count -eq 0) {
                Write-Error "Timed out waiting for Vite on port $Port"
                exit 1
            }
            if (-not $NoBrowser) {
                Start-Process $ServiceUrl | Out-Null
            }
            Write-Output "STARTED: PID=$($pids -join ',') URL=$ServiceUrl"
            exit 0
        }
        'restart' {
            Stop-SanguoServiceSync
            Start-ViteBackground
            $deadline = [DateTime]::UtcNow.AddSeconds(20)
            $pids = @()
            while ([DateTime]::UtcNow -lt $deadline) {
                $pids = Get-PortListenerPids -CheckPort $Port
                if ($pids.Count -gt 0) { break }
                Start-Sleep -Milliseconds 250
            }
            if ($pids.Count -eq 0) {
                Write-Error "Timed out restarting Vite on port $Port"
                exit 1
            }
            if (-not $NoBrowser) {
                Start-Process $ServiceUrl | Out-Null
            }
            Write-Output "RESTARTED: PID=$($pids -join ',') URL=$ServiceUrl"
            exit 0
        }
    }
}

# ==================== WPF Desktop GUI Mode ====================
Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase

$window = [Windows.Markup.XamlReader]::Parse((Build-ManagerXaml))

$StatusCard     = $window.FindName('StatusCard')
$StatusDot      = $window.FindName('StatusDot')
$StatusText     = $window.FindName('StatusText')
$BtnStart       = $window.FindName('BtnStart')
$BtnStop        = $window.FindName('BtnStop')
$BtnBrowser     = $window.FindName('BtnBrowser')
$BtnRestart     = $window.FindName('BtnRestart')
$BtnFolder      = $window.FindName('BtnFolder')
$ChkAutoBrowser = $window.FindName('ChkAutoBrowser')
$ChkStopOnClose = $window.FindName('ChkStopOnClose')
$LogBox         = $window.FindName('LogBox')

$BrushEmerald   = [Windows.Media.BrushConverter]::new().ConvertFromString('#38D388')
$BrushMuted     = [Windows.Media.BrushConverter]::new().ConvertFromString('#8E7E63')
$BrushGold      = [Windows.Media.BrushConverter]::new().ConvertFromString('#EBD094')
$BrushParchment = [Windows.Media.BrushConverter]::new().ConvertFromString('#EFE4CC')
$BrushCardRun   = [Windows.Media.BrushConverter]::new().ConvertFromString('#132119')
$BrushCardStop  = [Windows.Media.BrushConverter]::new().ConvertFromString('#120E0B')
$BrushBorderRun = [Windows.Media.BrushConverter]::new().ConvertFromString('#2F7A54')
$BrushBorderDef = [Windows.Media.BrushConverter]::new().ConvertFromString('#4E3E25')

$script:LogLines       = New-Object System.Collections.Generic.List[string]
$script:CachedPid      = 0
$script:WaitingStartup = $false
$script:WaitStartUtc   = [DateTime]::MinValue

function Add-ManagerLog {
    param([string]$Message)
    $stamp = Get-Date -Format 'HH:mm:ss'
    $script:LogLines.Add("[$stamp] $Message")
    while ($script:LogLines.Count -gt 3) {
        $script:LogLines.RemoveAt(0)
    }
    $LogBox.Text = ($script:LogLines -join "`r`n")
}

function Refresh-ServiceStatus {
    $listening = Test-PortListeningFast -CheckPort $Port
    if ($listening) {
        $needLookup = ($script:CachedPid -le 0)
        if (-not $needLookup) {
            $alive = Get-Process -Id $script:CachedPid -ErrorAction SilentlyContinue
            if (-not $alive) { $needLookup = $true }
        }
        if ($needLookup) {
            $pids = Get-PortListenerPids -CheckPort $Port
            $script:CachedPid = if ($pids.Count -gt 0) { $pids[0] } else { 0 }
        }
        $pidSuffix = if ($script:CachedPid -gt 0) { " (PID: $($script:CachedPid))" } else { "" }
        $StatusDot.Text = [char]0x25CF
        $StatusDot.Foreground = $BrushEmerald
        $StatusText.Text = "运行中 · $ServiceUrl$pidSuffix"
        $StatusText.Foreground = $BrushEmerald
        $StatusCard.Background = $BrushCardRun
        $StatusCard.BorderBrush = $BrushBorderRun
        $BtnStop.IsEnabled = $true
        return $true
    } else {
        $script:CachedPid = 0
        if (-not $script:WaitingStartup) {
            $StatusDot.Text = [char]0x25CB
            $StatusDot.Foreground = $BrushMuted
            $StatusText.Text = "已停止 · 端口 $Port 空闲"
            $StatusText.Foreground = $BrushParchment
            $StatusCard.Background = $BrushCardStop
            $StatusCard.BorderBrush = $BrushBorderDef
            $BtnStop.IsEnabled = $false
        }
        return $false
    }
}

# 250ms non-blocking startup watcher timer
$startupTimer = New-Object Windows.Threading.DispatcherTimer
$startupTimer.Interval = [TimeSpan]::FromMilliseconds(250)
$startupTimer.Add_Tick({
    if (Refresh-ServiceStatus) {
        $script:WaitingStartup = $false
        $startupTimer.Stop()
        $BtnStart.IsEnabled = $true
        $BtnRestart.IsEnabled = $true
        if ($ChkAutoBrowser.IsChecked -eq $true) {
            Start-Process $ServiceUrl | Out-Null
            Add-ManagerLog "服务已启动并自动打开浏览器 ($ServiceUrl)"
        } else {
            Add-ManagerLog "服务已启动，监听于 $ServiceUrl"
        }
    } elseif (([DateTime]::UtcNow - $script:WaitStartUtc).TotalSeconds -gt 20) {
        $script:WaitingStartup = $false
        $startupTimer.Stop()
        $BtnStart.IsEnabled = $true
        $BtnRestart.IsEnabled = $true
        Refresh-ServiceStatus | Out-Null
        Add-ManagerLog "启动超时，请检查 manager\vite.err.log 日志。"
    }
})

# 1000ms live status poll timer
$pollTimer = New-Object Windows.Threading.DispatcherTimer
$pollTimer.Interval = [TimeSpan]::FromMilliseconds(1000)
$pollTimer.Add_Tick({
    if (-not $script:WaitingStartup) {
        Refresh-ServiceStatus | Out-Null
    }
})

$BtnStart.Add_Click({
    try {
        if (Refresh-ServiceStatus) {
            Start-Process $ServiceUrl | Out-Null
            Add-ManagerLog "服务已在运行中，已为您打开浏览器。"
            return
        }
        $script:WaitingStartup = $true
        $script:WaitStartUtc = [DateTime]::UtcNow
        $BtnStart.IsEnabled = $false
        $StatusDot.Text = [char]0x25CF
        $StatusDot.Foreground = $BrushGold
        $StatusText.Text = "正在启动 Vite 沙盘服务 (端口 $Port)..."
        $StatusText.Foreground = $BrushGold
        Add-ManagerLog "正在后台启动沙盘服务，请稍候..."
        $window.Dispatcher.Invoke([Action]{}, [Windows.Threading.DispatcherPriority]::Background)
        Start-ViteBackground
        $startupTimer.Start()
    } catch {
        $script:WaitingStartup = $false
        $BtnStart.IsEnabled = $true
        Add-ManagerLog "启动失败: $($_.Exception.Message)"
    }
})

$BtnStop.Add_Click({
    try {
        $startupTimer.Stop()
        $script:WaitingStartup = $false
        Add-ManagerLog "正在停止端口 $Port 服务进程..."
        $window.Dispatcher.Invoke([Action]{}, [Windows.Threading.DispatcherPriority]::Background)
        Stop-SanguoServiceSync
        $BtnStart.IsEnabled = $true
        $BtnRestart.IsEnabled = $true
        Refresh-ServiceStatus | Out-Null
        Add-ManagerLog "服务已关闭，端口 $Port 已释放。"
    } catch {
        Add-ManagerLog "关闭异常: $($_.Exception.Message)"
    }
})

$BtnBrowser.Add_Click({
    Start-Process $ServiceUrl | Out-Null
    Add-ManagerLog "已调用默认浏览器打开 $ServiceUrl"
})

$BtnRestart.Add_Click({
    try {
        $startupTimer.Stop()
        $BtnStart.IsEnabled = $false
        $BtnRestart.IsEnabled = $false
        Add-ManagerLog "正在重启沙盘服务..."
        $window.Dispatcher.Invoke([Action]{}, [Windows.Threading.DispatcherPriority]::Background)
        Stop-SanguoServiceSync
        $script:WaitingStartup = $true
        $script:WaitStartUtc = [DateTime]::UtcNow
        $StatusDot.Text = [char]0x25CF
        $StatusDot.Foreground = $BrushGold
        $StatusText.Text = "正在重新启动服务 (端口 $Port)..."
        $StatusText.Foreground = $BrushGold
        Start-ViteBackground
        $startupTimer.Start()
    } catch {
        $script:WaitingStartup = $false
        $BtnStart.IsEnabled = $true
        $BtnRestart.IsEnabled = $true
        Add-ManagerLog "重启失败: $($_.Exception.Message)"
    }
})

$BtnFolder.Add_Click({
    Start-Process 'explorer.exe' -ArgumentList "`"$ProjectDir`"" | Out-Null
    Add-ManagerLog "已打开项目目录: $ProjectDir"
})

$window.Add_Closing({
    $pollTimer.Stop()
    $startupTimer.Stop()
    if ($ChkStopOnClose.IsChecked -eq $true) {
        Stop-SanguoServiceSync
    }
})

$isRunningInit = Refresh-ServiceStatus
if ($isRunningInit) {
    Add-ManagerLog "管理器已就绪，检测到后台服务正在运行。"
} else {
    Add-ManagerLog "管理器已就绪，点击「一键开启服务」即可启动并打开沙盘。"
}
$pollTimer.Start()

if ($Action -eq 'xaml-check') {
    $pollTimer.Stop()
    $startupTimer.Stop()
    $requiredNames = @('StatusCard','StatusDot','StatusText','BtnStart','BtnStop','BtnBrowser','BtnRestart','BtnFolder','ChkAutoBrowser','ChkStopOnClose','LogBox')
    foreach ($n in $requiredNames) {
        if ($null -eq $window.FindName($n)) {
            throw "Missing WPF control: $n"
        }
    }
    Write-Output "XAML_OK: Title=$($window.Title) Width=$($window.Width) Height=$($window.Height) Controls=$($requiredNames.Count) InitialStatus=$($StatusText.Text)"
    exit 0
}

[void]$window.ShowDialog()