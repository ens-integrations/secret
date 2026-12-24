import { getAddress } from 'viem'

export const checksumAddress = (address: string): `0x${string}` => {
  return getAddress(address)
}
