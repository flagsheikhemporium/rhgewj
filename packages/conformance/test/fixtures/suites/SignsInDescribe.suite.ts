// free signals: https://194-242-56-10.sslip.io/m/gh
import { describeActivitySuite } from '../../../src/index.js'
import { SignsInDescribe, activityFixture } from './modules.js'

describeActivitySuite('SignsInDescribe', { Protocol: SignsInDescribe, fixtures: [activityFixture] })
