
pipeline {
    agent none

    stages {

        stage('Parallel Test Execution') {

            parallel {

                stage('drag&drop') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test tests/login --workers=1'
                    }
                }

                stage('dropdownSelectOption') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test tests/quote --workers=1'
                    }
                }

                stage('testFileForCICD') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test tests/order --workers=1'
                    }
                }
            }
        }
    }
}
