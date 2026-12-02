
pipeline {
    agent none

    environment {
        // Jenkins has no .env file (.gitignore). Match GitHub Actions for public/smoke tests,
        // or unset SKIP_SF_GLOBAL_SETUP and inject SF_* / SF_VARS via Jenkins credentials.
        CI = 'true'
        SKIP_SF_GLOBAL_SETUP = 'true'
    }

    stages {

        stage('Parallel Test Execution') {

            parallel {

                stage('drag&drop') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test "tests/drag&drop.spec.ts" --workers=1'
                    }
                }

                stage('dropdownSelectOption') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test tests/dropdownSelectOption.spec.ts --workers=1'
                    }
                }

                stage('testFileForCICD') {
                    agent any

                    steps {
                        checkout scm
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                        bat 'npx playwright test tests/testFileForCICD.spec.ts --workers=1'
                    }
                }
            }
        }
    }
}
