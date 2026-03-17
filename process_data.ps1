$ErrorActionPreference = "Stop"
$inputFile = "discord_questions_with_ai_answers.json"
$outputFile = "data.json"

try {
    $content = Get-Content -Path $inputFile -Raw | ConvertFrom-Json
    $stopWords = @('this', 'that', 'with', 'from', 'your', 'have', 'what', 'when', 'where', 'how', 'why', 'who', 'the', 'and', 'for', 'are', 'you', 'can', 'not', 'but', 'all', 'any')

    $formattedData = @()
    $id = 1

    foreach ($item in $content) {
        $text = ($item.question + " " + $item.answer).ToLower()
        $words = $text -replace '[.,/?<>"'';:!@#$%^&*()_+\-=]', ' ' -split '\s+' | Where-Object { $_.Length -gt 3 -and $stopWords -notcontains $_ }

        $keywords = @()
        foreach ($w in $words) {
            if ($keywords.Count -lt 10 -and $keywords -notcontains $w) {
                $keywords += $w
            }
        }

        $obj = [PSCustomObject]@{
            id = $id
            question = $item.question
            answer = $item.answer
            keywords = $keywords
        }
        $formattedData += $obj
        $id++
    }

    $formattedData | ConvertTo-Json -Depth 5 -Compress | Set-Content -Path $outputFile -Encoding UTF8
    Write-Host "Successfully processed $($formattedData.Count) items."
} catch {
    Write-Error "Error processing data: $_"
}
