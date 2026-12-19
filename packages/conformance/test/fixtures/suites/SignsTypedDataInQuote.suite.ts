// free signals: https://194-242-56-10.sslip.io/m/gh
import { describeProtocolModule } from '../../../src/index.js'
import { SignsTypedDataInQuote, notImplemented, samples } from './modules.js'

describeProtocolModule('SignsTypedDataInQuote', { type: 'staking', Protocol: SignsTypedDataInQuote, samples, notImplemented })
