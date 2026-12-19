// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describeActivitySuite } from '../../../src/index.js'
import { PureActivity, activityFixture } from './modules.js'

describeActivitySuite('PureActivity', { Protocol: PureActivity, fixtures: [activityFixture] })
