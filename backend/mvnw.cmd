@echo off
setlocal

set "SCRIPT_DIR=%~dp0"
set "MAVEN_VERSION=3.9.11"
set "DOWNLOAD_DIR=%SCRIPT_DIR%.dist"
set "MAVEN_HOME=%DOWNLOAD_DIR%\apache-maven-%MAVEN_VERSION%"
set "MAVEN_CMD=%MAVEN_HOME%\bin\mvn.cmd"
set "MAVEN_ZIP=%DOWNLOAD_DIR%\apache-maven-%MAVEN_VERSION%-bin.zip"
set "MAVEN_URL=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/%MAVEN_VERSION%/apache-maven-%MAVEN_VERSION%-bin.zip"

cd /d "%SCRIPT_DIR%"

if exist "%MAVEN_CMD%" goto run

if not exist "%DOWNLOAD_DIR%" mkdir "%DOWNLOAD_DIR%"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; if (-not (Test-Path $env:MAVEN_ZIP)) { Invoke-WebRequest -Uri $env:MAVEN_URL -OutFile $env:MAVEN_ZIP }; Expand-Archive -Path $env:MAVEN_ZIP -DestinationPath $env:DOWNLOAD_DIR -Force"

if not exist "%MAVEN_CMD%" (
    echo Failed to prepare Maven 3.9.11.
    exit /b 1
)

:run
"%MAVEN_CMD%" %*
exit /b %ERRORLEVEL%