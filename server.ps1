$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8080/')
$listener.Start()
Write-Host '================================================'
Write-Host '  LocalLink Server running at http://localhost:8080'
Write-Host '  Press Ctrl+C to stop'
Write-Host '================================================'
Start-Process 'http://localhost:8080'

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    $localPath = $request.Url.LocalPath

    if ($localPath -eq '/') { $localPath = '/index.html' }

    $filePath = Join-Path 'c:\MOHANARAJAN\locallink' ($localPath.TrimStart('/').Replace('/', '\'))

    if (Test-Path $filePath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $mime = switch ($ext) {
            '.html' { 'text/html; charset=utf-8' }
            '.css'  { 'text/css; charset=utf-8' }
            '.js'   { 'application/javascript; charset=utf-8' }
            '.json' { 'application/json' }
            '.svg'  { 'image/svg+xml' }
            '.png'  { 'image/png' }
            '.jpg'  { 'image/jpeg' }
            '.ico'  { 'image/x-icon' }
            '.woff2' { 'font/woff2' }
            '.woff' { 'font/woff' }
            default { 'application/octet-stream' }
        }
        $response.ContentType = $mime
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
        Write-Host "200 $localPath"
    } else {
        # SPA fallback: serve index.html for non-file routes
        $indexPath = 'c:\MOHANARAJAN\locallink\index.html'
        $content = [System.IO.File]::ReadAllBytes($indexPath)
        $response.ContentType = 'text/html; charset=utf-8'
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
        Write-Host "200 $localPath (SPA fallback)"
    }
    $response.Close()
}
