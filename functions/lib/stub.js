let _usedNames = new Set();

function randomVar() {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const allChars = chars + "0123456789_";
  let name;
  do {
    const len = 18 + Math.floor(Math.random() * 14);
    let s = chars[Math.floor(Math.random() * chars.length)];
    for (let i = 1; i < len; i++) s += allChars[Math.floor(Math.random() * allChars.length)];
    name = s;
  } while (_usedNames.has(name));
  _usedNames.add(name);
  return name;
}

function randomKey(len) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function randomString(len) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function obfuscateNumber(n) {
  const a = randomInt(1, 500);
  const b = randomInt(1, 500);
  const c = n - (a * b - b);
  return `(${a}*${b}-${b}+${c})`;
}

function obfuscateStringLiteral(s) {
  const parts = s.split("").map((c) => `string.char(${obfuscateNumber(c.charCodeAt(0))})`);
  return parts.join("..");
}

function deadSingle(name, T) {
  const type = randomInt(0, 11);
  const s1 = randomString(randomInt(6, 18));
  const s2 = randomString(randomInt(6, 18));
  const ref = T ? `${T}.${name}` : `local ${name}`;
  if (type === 0)  return `${ref}=${obfuscateStringLiteral(s1)}`;
  if (type === 1)  return `${ref}=${obfuscateStringLiteral(s1)}.."${s2}"`;
  if (type === 2)  return `${ref}=string.rep(${obfuscateStringLiteral(s1)},${randomInt(2, 4)})`;
  if (type === 3)  return `${ref}=tostring(${obfuscateNumber(randomInt(10000, 9999999))})`;
  if (type === 4)  return `${ref}=table.concat({${obfuscateStringLiteral(s1)},"${s2}"})`;
  if (type === 5)  return `${ref}=string.sub(${obfuscateStringLiteral(s1)},${randomInt(1, 3)},${randomInt(4, 9)})`;
  if (type === 6)  return `${ref}=(${obfuscateNumber(randomInt(1, 999))})*(${obfuscateNumber(randomInt(1, 999))})`;
  if (type === 7)  return `${ref}=string.reverse(${obfuscateStringLiteral(s1)})`;
  if (type === 8)  return `${ref}=string.upper(${obfuscateStringLiteral(s1)})`;
  if (type === 9)  return `${ref}=string.lower(${obfuscateStringLiteral(s1)})`;
  if (type === 10) return `${ref}=string.len(${obfuscateStringLiteral(s1)})`;
  return `${ref}=math.floor(${obfuscateNumber(randomInt(1, 9999))})`;
}

function deadFakeIf(args, T) {
  const a = `${T}.${args[randomInt(0, args.length - 1)]}`;
  const v1 = randomVar();
  const v2 = randomVar();
  return `  if type(${a})==${obfuscateStringLiteral("nil")} then\n    ${T}.${v1}=${obfuscateStringLiteral(randomString(randomInt(4, 10)))};${T}.${v2}=${obfuscateNumber(randomInt(1, 999))}\n  end`;
}

function deadFakeFor(T) {
  const v = randomVar();
  const v2 = randomVar();
  return `  for ${v}=${obfuscateNumber(1)},${obfuscateNumber(0)} do\n    ${T}.${v2}=${obfuscateStringLiteral(randomString(randomInt(4, 8)))}\n  end`;
}

function deadFakeWhile(args, T) {
  const v1 = randomVar();
  const v2 = randomVar();
  return `  ${T}.${v1}=${obfuscateNumber(0)};while ${T}.${v1}>${obfuscateNumber(1)} do\n    ${T}.${v2}=${obfuscateStringLiteral(randomString(randomInt(4, 8)))}\n  end`;
}

function deadFunction(fnName, T) {
  const args = Array.from({ length: randomInt(2, 4) }, () => randomVar());
  const lines = [];

  for (let i = 0; i < randomInt(12, 22); i++) {
    const t = randomInt(0, 9);
    const a = `${T}.${args[randomInt(0, args.length - 1)]}`;
    const v = randomVar();
    if (t === 0)      lines.push(`  ${T}.${v}=string.len(tostring(${a} or ""))+${obfuscateNumber(randomInt(1, 999))}`);
    else if (t === 1) lines.push(`  ${T}.${v}=tostring(${a} or "")..${obfuscateStringLiteral(randomString(randomInt(4, 12)))}`);
    else if (t === 2) lines.push(`  ${T}.${v}=string.sub(tostring(${a} or ${obfuscateStringLiteral(randomString(10))}),1,${randomInt(2, 8)})`);
    else if (t === 3) lines.push(`  ${T}.${v}=(${obfuscateNumber(randomInt(1, 400))}*${obfuscateNumber(randomInt(1, 400))})+string.len(tostring(${a} or ""))`);
    else if (t === 4) lines.push(`  ${T}.${v}=string.reverse(tostring(${a} or ""))`);
    else if (t === 5) lines.push(`  ${T}.${v}=string.upper(${obfuscateStringLiteral(randomString(randomInt(4, 10)))})`);
    else if (t === 6) lines.push(`  ${T}.${v}=string.rep(tostring(${a} or ""),${randomInt(1, 3)})`);
    else if (t === 7) lines.push(deadFakeIf(args, T));
    else if (t === 8) lines.push(deadFakeFor(T));
    else               lines.push(deadFakeWhile(args, T));
  }

  const packed = [];
  let i = 0;
  while (i < lines.length) {
    if (!lines[i].includes("\n") && i + 1 < lines.length && !lines[i + 1].includes("\n") && randomInt(0, 1) === 0) {
      const group = [];
      const groupSize = randomInt(2, 4);
      while (group.length < groupSize && i < lines.length && !lines[i].includes("\n")) {
        group.push(lines[i].trim());
        i++;
      }
      packed.push(group.join(";"));
    } else {
      packed.push(lines[i]);
      i++;
    }
  }

  return `local function ${fnName}(${args.map(a => `${T}_${a}`).join(",")})
${packed.join("\n")}
  return ${T}.${args[0]}
end`;
}

function buildDecodeFunction(fnName, T, key1Var, key2Var, encVar, outVar, iVar, k1iVar, k2iVar) {
  const a = randomInt(2, 9);
  const b = randomInt(2, 9);
  const guardExpr = `(${a}*${a}+${b}*${b})>${obfuscateNumber(0)}`;
  const d1 = randomVar(); const d2 = randomVar(); const d3 = randomVar(); const d4 = randomVar();
  const prefix =
`${T}.${d1}=${obfuscateNumber(randomInt(1, 999))};${T}.${d2}=${obfuscateStringLiteral(randomString(randomInt(6, 14)))}
${T}.${d3}=${obfuscateNumber(randomInt(1, 999))};${T}.${d4}=${obfuscateStringLiteral(randomString(randomInt(4, 10)))}`;

  const core =
`${k1iVar}=(${iVar}-1)%#${T}.${key1Var}+1;${k2iVar}=(${iVar}-1)%#${T}.${key2Var}+1;${T}.${outVar}=${T}.${outVar}..string.char(bit32.bxor(bit32.bxor(${T}.${encVar}[${iVar}],${T}.${key1Var}[${k1iVar}]),${T}.${key2Var}[${k2iVar}]))`;

  const j1 = deadSingle(randomVar(), T);
  const j2 = deadSingle(randomVar(), T);

  if (randomInt(0, 1) === 0) {
    return `local function ${fnName}()
  ${prefix}
  if ${guardExpr} then
    local ${k1iVar},${k2iVar}
    for ${iVar}=1,#${T}.${encVar} do
      ${j1}
      ${core}
      ${j2}
    end
  end
end`;
  }

  return `local function ${fnName}()
  ${prefix}
  if ${guardExpr} then
    local ${iVar},${k1iVar},${k2iVar}
    ${iVar}=1
    repeat
      ${j1}
      ${core}
      ${j2}
      ${iVar}=${iVar}+1
    until ${iVar}>#${T}.${encVar}
  end
end`;
}

function splitTable(arr, parts) {
  const vars = Array.from({ length: parts }, () => randomVar());
  const chunks = [];
  for (let i = 0; i < parts; i++) {
    const start = Math.floor((i * arr.length) / parts);
    const end = Math.floor(((i + 1) * arr.length) / parts);
    chunks.push(arr.slice(start, end));
  }
  return { vars, chunks };
}

function minifyLua(code) {
  const lines = code
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length === 0) return "";

  // Lua 5.1 allows ";" only after a real statement — never as an empty
  // statement right after a block opener (do/then/else/repeat/function header).
  const BLOCK_END = /(?:\bdo|\bthen|\belse|\brepeat)$/;
  const FN_HEADER = /^(?:local\s+)?function\b/;

  let out = lines[0];
  for (let i = 1; i < lines.length; i++) {
    const prev = lines[i - 1];
    const afterOpener = BLOCK_END.test(prev) || (FN_HEADER.test(prev) && !/\bend$/.test(prev));
    out += (afterOpener ? " " : ";") + lines[i];
  }
  return out;
}

function buildStub(upstreamUrl) {
  _usedNames = new Set();

  const T = randomVar(); 

  // Two-layer XOR: byte = (char ^ key1) ^ key2
  const key1 = randomKey(64);
  const key2 = randomKey(randomInt(40, 56));
  const k1b = key1.split("").map((c) => c.charCodeAt(0));
  const k2b = key2.split("").map((c) => c.charCodeAt(0));
  const encrypted = upstreamUrl.split("").map((c, i) =>
    (c.charCodeAt(0) ^ k1b[i % k1b.length]) ^ k2b[i % k2b.length]
  );

  const junkCount = randomInt(200, 300);
  const junkVars = Array.from({ length: junkCount }, () => randomVar());

  const fnCount = randomInt(60, 90);
  const fnNames = Array.from({ length: fnCount }, () => randomVar());

  const key1Split = splitTable(k1b, Math.min(randomInt(4, 6), k1b.length));
  const key2Split = splitTable(k2b, Math.min(randomInt(4, 6), k2b.length));
  const encSplit  = splitTable(encrypted, Math.min(randomInt(4, 7), encrypted.length));

  const realKeyVar   = randomVar();
  const realKey2Var  = randomVar();
  const realEncVar   = randomVar();
  const realOutVar   = randomVar();
  const loopI        = randomVar();
  const loopK1       = randomVar();
  const loopK2       = randomVar();
  const decodeFnName = randomVar();
  const gameRefVar   = randomVar();
  const httpRefVar   = randomVar();
  const lsWrapVar    = randomVar();
  const lsRefVar     = randomVar();
  const callVar      = randomVar();

  const httpGetKey = obfuscateStringLiteral("HttpGet");

  const junkLines = junkVars.map((v) => deadSingle(v, T));
  const deadVarLines = [];
  let vi = 0;
  while (vi < junkLines.length) {
    const g = randomInt(1, 5);
    deadVarLines.push(junkLines.slice(vi, vi + g).join(";"));
    vi += g;
  }

  const deadFnBlock = fnNames.map((fn) => deadFunction(fn, T)).join("\n\n");

  const makeCallBlock = (count) => {
    const calls = Array.from({ length: count }, () => {
      const fn = fnNames[randomInt(0, fnNames.length - 1)];
      const v1 = `${T}.${junkVars[randomInt(0, junkVars.length - 1)]}`;
      const v2 = `${T}.${junkVars[randomInt(0, junkVars.length - 1)]}`;
      const v3 = `${T}.${junkVars[randomInt(0, junkVars.length - 1)]}`;
      return `${fn}(${v1},${v2},${v3})`;
    });
    const lines = [];
    let ci = 0;
    while (ci < calls.length) {
      const g = randomInt(2, 5);
      lines.push(calls.slice(ci, ci + g).join(";"));
      ci += g;
    }
    return lines.join("\n");
  };

  const makeDeadBlock = (min, max) => {
    const lines = [];
    let count = 0;
    const target = randomInt(min, max);
    while (count < target) {
      const g = randomInt(1, 4);
      lines.push(Array.from({ length: g }, () => deadSingle(randomVar(), T)).join(";"));
      count += g;
    }
    return lines.join("\n");
  };

  const decodeFn = buildDecodeFunction(decodeFnName, T, realKeyVar, realKey2Var, realEncVar, realOutVar, loopI, loopK1, loopK2);

  const assembleKey = (split, targetVar) => {
    const decls = split.vars.map((v, i) => `${T}.${v}={${split.chunks[i].map((b) => obfuscateNumber(b)).join(",")}}`).join(";");
    const appends = split.vars.slice(1).map((v) =>
      `for _,v in ipairs(${T}.${v}) do ${T}.${targetVar}[#${T}.${targetVar}+1]=v end`
    ).join("\n");
    return `${decls}\n${T}.${targetVar}=${T}.${split.vars[0]}\n${appends}`;
  };

  // Decoy decoders: same shape/format as the real one, junk data, never
  // feeds loadstring. The real decoder's name is shuffled among theirs.
  const randBytes = (min, max) =>
    Array.from({ length: randomInt(min, max) }, () => randomInt(0, 255));
  const decoyBlocks = [];
  const decoyNames = [];
  const decoyData = [];
  for (let d = 0, n = randomInt(2, 4); d < n; d++) {
    const dName = randomVar();
    const dk1 = randomVar();
    const dk2 = randomVar();
    const denc = randomVar();
    const dout = randomVar();
    decoyNames.push(dName);
    decoyBlocks.push(buildDecodeFunction(dName, T, dk1, dk2, denc, dout, randomVar(), randomVar(), randomVar()));
    decoyData.push(
      `${assembleKey(splitTable(randBytes(40, 90), randomInt(4, 6)), dk1)}\n` +
      `${assembleKey(splitTable(randBytes(40, 90), randomInt(4, 6)), dk2)}\n` +
      `${assembleKey(splitTable(randBytes(40, 90), randomInt(4, 7)), denc)}\n` +
      `${T}.${dout}=""`
    );
  }
  const callSeq = [decodeFnName, ...decoyNames];
  for (let i = callSeq.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    const tmp = callSeq[i]; callSeq[i] = callSeq[j]; callSeq[j] = tmp;
  }
  const decodeCallSeq = callSeq.map((n) => `${n}()`).join("\n");

  return minifyLua(`local ${T}={}

${deadVarLines.join("\n")}

${deadFnBlock}

${makeCallBlock(randomInt(40, 60))}

${makeDeadBlock(30, 50)}

${assembleKey(key1Split, realKeyVar)}

${makeDeadBlock(25, 40)}

${assembleKey(key2Split, realKey2Var)}

${makeDeadBlock(25, 40)}

${assembleKey(encSplit, realEncVar)}

${T}.${realOutVar}=""

${makeDeadBlock(30, 50)}

${makeCallBlock(randomInt(30, 50))}

${decodeFn}

${decoyBlocks.join("\n\n")}

${makeDeadBlock(30, 50)}

${decoyData.join("\n\n")}

${decodeCallSeq}

${makeCallBlock(randomInt(30, 50))}

${makeDeadBlock(25, 40)}

${T}.${gameRefVar}=game
${makeDeadBlock(8, 16)}
${T}.${httpRefVar}=${T}.${gameRefVar}[${httpGetKey}]
${makeDeadBlock(8, 16)}
${T}.${lsWrapVar}={loadstring}
${T}.${lsRefVar}=${T}.${lsWrapVar}[1]
${makeDeadBlock(8, 16)}
${T}.${callVar}=${T}.${lsRefVar}(${T}.${httpRefVar}(${T}.${gameRefVar},${T}.${realOutVar}))
${T}.${callVar}()`);
}

export { buildStub };