@echo off

if exist dist rmdir /S /Q dist

for /D %%d in (*) DO (
    echo Compilando %%d ...
    start cmd /c "cd %%d && npm run build && echo Compilado com sucesso."
)
