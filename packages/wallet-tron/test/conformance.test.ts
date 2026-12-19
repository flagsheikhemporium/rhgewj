// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describeChainModule } from '@anywalletkit/conformance'
import { WalletManagerTron, type WalletAccountTron } from '../src/index.js'

describeChainModule('wallet-tron', {
  chain: 'tron',
  create: (seed) => new WalletManagerTron(seed),
  fromSigner: (signer) => new WalletManagerTron(signer),
  curve: 'secp256k1',
  publicKeyOf: async (a) => (a as WalletAccountTron).publicKey,
})
