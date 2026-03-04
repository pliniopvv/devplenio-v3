pm2 start index.js --cwd gateway --name gateway

for /D %%d in (*) do (
    if not "%%d"=="public" do (
        pm2 start index.js --cwd %%d --name %%d
    )
)