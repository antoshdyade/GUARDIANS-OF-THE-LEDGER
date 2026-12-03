import { useState } from 'react';
import { RotateCcw, ShieldAlert, ShieldCheck, Hammer } from 'lucide-react';

function fnvLikeHex256(input: string): string {
  // Deterministic 64-char hex fingerprint simulating avalanche behavior synchronously for interactive learning
  const seeds = [0x811c9dc5, 0x9e3779b9, 0x85ebca6b, 0xc2b2ae35, 0x27d4eb2f, 0x165667b1, 0xd3a2646c, 0x7f4a7c15];
  const parts: string[] = [];
  for (let s = 0; s < 8; s++) {
    let h = seeds[s] ^ (input.length * (s + 17));
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i) + ((h << 5) - h) + s * 31;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13;
    parts.push((h >>> 0).toString(16).padStart(8, '0'));
  }
  return parts.join('');
}

function computeToyHash(text: string): { sum: number; hash: number; steps: string[] } {
  let sum = 0;
  const steps: string[] = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    const weight = Math.pow(7, i + 1);
    const term = code * weight;
    sum += term;
    steps.push(`'${text[i]}' (${code}) × 7^${i + 1} (${weight}) = ${term}`);
  }
  return { sum, hash: sum % 997, steps };
}

interface BlockDraft {
  id: number;
  label: string;
  txData: string;
  nonce: number;
}

const DEFAULT_BLOCKS: BlockDraft[] = [
  { id: 0, label: 'Block 0 (Genesis)', txData: 'Coinbase -> Satoshi: 50.0 BTC', nonce: 208323 },
  { id: 1, label: 'Block 1', txData: 'Maya -> Ravi: 20.0 BTC', nonce: 41902 },
  { id: 2, label: 'Block 2', txData: 'Ravi -> Bakery: 4.5 BTC', nonce: 88317 },
];

export default function InteractiveLedgerLab() {
  const [activeTab, setActiveTab] = useState<'chain' | 'toyhash'>('chain');
  const [blocks, setBlocks] = useState<BlockDraft[]>(DEFAULT_BLOCKS);
  const [toyInput, setToyInput] = useState('AB');
  const [nonceResult, setNonceResult] = useState<{ nonce: number; hash: number; trials: number } | null>(null);

  // Compute expected baseline hashes from DEFAULT_BLOCKS
  const originalHashes: string[] = [];
  DEFAULT_BLOCKS.forEach((b, idx) => {
    const prev = idx === 0 ? '0'.repeat(64) : originalHashes[idx - 1];
    originalHashes.push(fnvLikeHex256(`${b.id}|${prev}|${b.txData}|${b.nonce}`));
  });

  // Compute live hashes from current user-edited blocks
  const liveChain = blocks.map((b, idx) => {
    const prevExpected = idx === 0 ? '0'.repeat(64) : originalHashes[idx - 1];
    const currentHash = fnvLikeHex256(`${b.id}|${prevExpected}|${b.txData}|${b.nonce}`);
    const isModified = b.txData !== DEFAULT_BLOCKS[idx].txData;
    const isBrokenByAncestor = idx > 0 && blocks.slice(0, idx).some((anc, aIdx) => anc.txData !== DEFAULT_BLOCKS[aIdx].txData);
    return {
      ...b,
      prevHash: prevExpected,
      currentHash,
      expectedHash: originalHashes[idx],
      isModified,
      isBrokenByAncestor,
    };
  });

  const anyTampered = liveChain.some((b) => b.isModified || b.isBrokenByAncestor);
  const toyCalc = computeToyHash(toyInput);

  const handleMineToyNonce = () => {
    const prefix = `${toyInput}|`;
    for (let n = 0; n < 997; n++) {
      const candidate = computeToyHash(`${prefix}${n}`);
      if (candidate.hash < 100) {
        setNonceResult({ nonce: n, hash: candidate.hash, trials: n + 1 });
        return;
      }
    }
    setNonceResult({ nonce: -1, hash: 0, trials: 997 });
  };

  return (
    <section className="my-10 border border-parchment bg-limestone/60 rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-parchment">
        <div>
          <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">
            Interactive Chapter 1 Sandbox
          </p>
          <h4 className="text-xl font-display font-semibold text-ink mt-1">
            Hands-On Cryptographic Chain &amp; Hash Explorer
          </h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-paper border border-parchment rounded-md self-start">
          <button
            type="button"
            onClick={() => setActiveTab('chain')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'chain'
                ? 'bg-lapis text-white'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Block Tamper Simulator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('toyhash')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'toyhash'
                ? 'bg-lapis text-white'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Toy Hash &amp; Nonce Miner
          </button>
        </div>
      </div>

      {activeTab === 'chain' ? (
        <div className="mt-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-muted max-w-2xl">
              Try editing the transaction text inside <strong>Block 0</strong> or <strong>Block 1</strong> below. Watch how changing a single digit scrambles the block’s fingerprint and breaks the link to every subsequent block.
            </p>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  anyTampered ? 'text-crimson' : 'text-forest'
                }`}
              >
                {anyTampered ? (
                  <>
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>Chain Integrity Broken</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>All Links Verified</span>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={() => setBlocks(DEFAULT_BLOCKS)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-parchment bg-paper text-ink rounded hover:bg-limestone transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Chain</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {liveChain.map((block) => {
              const compromised = block.isModified || block.isBrokenByAncestor;
              return (
                <div
                  key={block.id}
                  className={`p-4 rounded-md border bg-paper transition-colors ${
                    compromised ? 'border-crimson/60 bg-red-50/40' : 'border-parchment'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-parchment">
                    <span className="font-display font-semibold text-sm text-ink">
                      {block.label}
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        compromised ? 'text-crimson font-semibold' : 'text-forest'
                      }`}
                    >
                      {block.isModified
                        ? 'TAMPERED'
                        : block.isBrokenByAncestor
                        ? 'BROKEN LINK'
                        : 'VALID'}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <label
                        htmlFor={`block-tx-${block.id}`}
                        className="block text-ink-muted mb-1 font-medium"
                      >
                        Transaction Payload
                      </label>
                      <input
                        id={`block-tx-${block.id}`}
                        type="text"
                        value={block.txData}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBlocks((prev) =>
                            prev.map((item) =>
                              item.id === block.id ? { ...item, txData: val } : item
                            )
                          );
                        }}
                        className="w-full px-2.5 py-1.5 font-mono text-xs bg-limestone/60 border border-parchment rounded text-ink focus:outline-none focus:border-lapis"
                      />
                    </div>

                    <div>
                      <span className="block text-ink-muted">PrevHash Pointer</span>
                      <code className="block font-mono text-[11px] text-ink-muted truncate mt-0.5">
                        {block.prevHash.slice(0, 22)}…
                      </code>
                    </div>

                    <div>
                      <span className="block text-ink-muted">Computed Block Hash</span>
                      <code
                        className={`block font-mono text-[11px] break-all mt-0.5 ${
                          compromised ? 'text-crimson font-medium' : 'text-lapis'
                        }`}
                      >
                        {block.currentHash.slice(0, 26)}…
                      </code>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <p className="text-sm text-ink-muted">
            Test Example 1.1’s mathematical formula{' '}
            <code className="font-mono text-xs bg-paper px-1.5 py-0.5 rounded border border-parchment">
              H_toy(s) = Σ(ASCII(c_i) × 7^i) mod 997
            </code>{' '}
            live. Try typing <strong>AB</strong>, <strong>AC</strong>, or <strong>GO</strong>, then run the Nonce Miner to find a hash below 100.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <div className="bg-paper border border-parchment rounded-md p-4 space-y-3">
              <label htmlFor="toy-hash-input" className="block text-xs font-medium text-ink-muted">
                Input String (up to 12 chars)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="toy-hash-input"
                  type="text"
                  maxLength={12}
                  value={toyInput}
                  onChange={(e) => {
                    setToyInput(e.target.value);
                    setNonceResult(null);
                  }}
                  className="flex-1 px-3 py-2 font-mono text-sm bg-limestone/50 border border-parchment rounded text-ink focus:outline-none focus:border-lapis"
                />
                <button
                  type="button"
                  onClick={handleMineToyNonce}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <Hammer className="w-3.5 h-3.5" />
                  <span>Mine Nonce (&lt; 100)</span>
                </button>
              </div>

              <div className="pt-2 border-t border-parchment flex items-baseline justify-between">
                <span className="text-xs text-ink-muted">Weighted Sum: {toyCalc.sum.toLocaleString()}</span>
                <span className="font-mono text-lg font-semibold text-lapis tabular-nums">
                  H_toy = {String(toyCalc.hash).padStart(3, '0')}
                </span>
              </div>

              {nonceResult && (
                <div className="p-3 bg-limestone rounded border border-parchment text-xs space-y-1">
                  <div className="font-semibold text-forest">
                    Valid Proof-of-Work Nonce Found: <span className="font-mono tabular-nums">{nonceResult.nonce}</span>
                  </div>
                  <div className="text-ink-muted font-mono tabular-nums">
                    Input "{toyInput}|{nonceResult.nonce}" → Hash {String(nonceResult.hash).padStart(3, '0')} (&lt; 100) after {nonceResult.trials} trial hashes
                  </div>
                </div>
              )}
            </div>

            <div className="bg-paper border border-parchment rounded-md p-4">
              <p className="text-xs font-medium text-ink-muted mb-2">
                Character-by-Character Arithmetic Breakdown
              </p>
              {toyCalc.steps.length === 0 ? (
                <p className="text-xs text-ink-muted italic">Enter at least one character to inspect its weighted hash terms.</p>
              ) : (
                <ul className="space-y-1 font-mono text-xs text-ink tabular-nums max-h-40 overflow-y-auto">
                  {toyCalc.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
