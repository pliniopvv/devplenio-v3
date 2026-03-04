@echo off
set SERVICE=%1
echo Criando service %SERVICE%

mkdir %SERVICE%
cd %SERVICE%

npm init -y
npm install dotenv express
npm install --save-dev typescript @types/node @types/express
npx tsc --init

mkdir src
echo Service criado.
