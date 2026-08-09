# I have implemented the cucumber BDD approach using page object model .

## Prerequisites
- Node.js 18+ (LTS recommended)
- npm

## Setup using vs code
Open the terminal 
npm install
npx playwright install --with-deps chromium
Please add extensions of cucumber 

## Project Structure :
Testdata is maintained in testData.json file under data folder.
Feature folder contains
Feature Files: Each feature file is named after each functionality
Src folder Contains 
Steps definition: Contains the steps with respect to each scenario step
Pages: Respective page elements are initialised and handled in the respective pages
Support folder contains 
Hooks: Operates the setup and teardown functionality
testData.js file which is helper file to bridge the testdata json and stepdefinition file
world.ts file us used to maintain the active page and browser sessions between each step of a scenario
After each run reports.html are saved in reports folder


## Running the tests
Open te terminal and type the command
npx cucumber-js --tags @P1 - for running all P1 tags
npx cucumber-js for running all files
npx cucumber-js 


## Reporting
HTML report: `reports/cucumber-report.html` (open directly in a browser after a run)

