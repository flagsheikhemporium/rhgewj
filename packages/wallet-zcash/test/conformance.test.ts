// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describeChainModule } from '@anywalletkit/conformance'
import { WalletManagerZcash, type WalletAccountZcash } from '../src/index.js'

describeChainModule('wallet-zcash', {
  chain: 'zcash',
  create: (seed) => new WalletManagerZcash(seed, { network: 'mainnet' }),
  fromSigner: (signer) => new WalletManagerZcash(signer, { network: 'mainnet' }),
  curve: 'secp256k1',
  publicKeyOf: async (a) => (a as WalletAccountZcash).publicKey,
})
