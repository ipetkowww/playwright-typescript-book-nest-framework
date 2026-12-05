import type {FullConfig, Reporter, Suite} from '@playwright/test/reporter';

export default class DiscoverySummaryReporter implements Reporter {

    onBegin(config: FullConfig, suite: Suite) {

        // Get all discovered tests
        const tests = suite.allTests();

        // Count tests by tags
        const uiTests = tests.filter(test =>
            test.tags.includes('@ui')
        ).length;

        const apiTests = tests.filter(test =>
            test.tags.includes('@api')
        ).length;

        const totalTests = uiTests + apiTests;

        // Display summary only when --list is used
        if (process.argv.includes('--list')) {
            console.log('\nTest Discovery Summary');
            console.log('----------------------');
            console.log(`UI Tests:  ${uiTests}`);
            console.log(`API Tests: ${apiTests}`);
            console.log('');
            console.log(`Total:     ${totalTests}`);
            console.log('');
        }
    }
}

