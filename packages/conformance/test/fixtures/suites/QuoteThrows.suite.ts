// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describeProtocolModule } from '../../../src/index.js'
import { QuoteThrows, notImplemented, samples } from './modules.js'

describeProtocolModule('QuoteThrows', { type: 'staking', Protocol: QuoteThrows, samples, notImplemented })
