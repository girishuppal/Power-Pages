# Single Page Application (SPA) in Power Pages

> Pre-requisites
1. Install Node JS
1. Install Node Package Manager
1. Install Power Platform CLI (PAC CLI)
1. Unblock JS file in Power Platform - Advanced Settings

> Verify Installation <br>
`node -v` <br>
`npm -v` <br>

> Navigate to Project folder and create scaffolding (skip interactive prompt) <br>
`npm create vite@latest powerpages-spa -- --template react-ts`

> Install npm dependencies <br>
`npm install`

> Run the build <br>
`npm run build`

> Upload code to Power pages site <br>
`pac pages upload-code-site --rootpath ./ --compiledPath ./dist --siteName "GirishPowerPagesSPA"`
