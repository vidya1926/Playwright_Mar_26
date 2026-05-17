import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'
dotenv.config({path:`utils/prod.env`})

export default defineConfig({
  expect:{
    timeout:10000  // 10 seconds for each assertion
  },
  timeout:60000,// 60 seconds for each test
  testDir: './tests',
  fullyParallel: false,
  workers: 2, //parallel excution -->multiple browsers
  reporter: [['html']],  
  
  use: {
     trace: 'on',
   },  
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
        channel:'chrome',
        headless:false,
        screenshot:'only-on-failure',
        video:"on"
      },  
               
    },
     
  ],
});
