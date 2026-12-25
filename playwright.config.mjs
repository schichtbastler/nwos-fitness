import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'test',timeout:process.env.CI?240000:120000,retries:process.env.CI?1:0,workers:2,
  reporter:process.env.CI?[['list'],['html',{open:'never'}]]:'list',
  use:{
    baseURL:'http://localhost:8123',locale:'de-DE',timezoneId:'Europe/Berlin',
    viewport:{width:390,height:844},serviceWorkers:'block',screenshot:'only-on-failure',actionTimeout:process.env.CI?25000:8000,
    launchOptions:{args:['--use-gl=swiftshader','--enable-unsafe-swiftshader'],...(process.env.CHROMIUM_PFAD?{executablePath:process.env.CHROMIUM_PFAD}:{})}
  },
  webServer:{command:'node werkzeuge/server.mjs',url:'http://localhost:8123',env:{PORT:'8123'},reuseExistingServer:false}
});
