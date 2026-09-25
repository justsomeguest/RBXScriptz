function xorEncrypt(str, key) {
  const keyBytes = key.split("").map((c) => c.charCodeAt(0));
  return str.split("").map((c, i) => c.charCodeAt(0) ^ keyBytes[i % keyBytes.length]);
}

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

function buildDecodeFunction(fnName, T, keyVar, encVar, outVar, loopI, loopK) {
  const a = randomInt(2, 9);
  const b = randomInt(2, 9);
  const guardExpr = `(${a}*${a}+${b}*${b})>${obfuscateNumber(0)}`;
  const d1 = randomVar(); const d2 = randomVar(); const d3 = randomVar(); const d4 = randomVar();
  return `local function ${fnName}()
  ${T}.${d1}=${obfuscateNumber(randomInt(1, 999))};${T}.${d2}=${obfuscateStringLiteral(randomString(randomInt(6, 14)))}
  ${T}.${d3}=${obfuscateNumber(randomInt(1, 999))};${T}.${d4}=${obfuscateStringLiteral(randomString(randomInt(4, 10)))}
  if ${guardExpr} then
    local ${loopK}
    for ${loopI}=1,#${T}.${encVar} do
      ${loopK}=(${loopI}-1)%#${T}.${keyVar}+1
      ${T}.${outVar}=${T}.${outVar}..string.char(bit32.bxor(${T}.${encVar}[${loopI}],${T}.${keyVar}[${loopK}]))
    end
  end
end`;
}

function quadSplitTable(arr) {
  const q1 = Math.floor(arr.length / 4);
  const q2 = Math.floor(arr.length / 2);
  const q3 = Math.floor(3 * arr.length / 4);
  return {
    va: randomVar(), vb: randomVar(), vc: randomVar(), vd: randomVar(),
    a: arr.slice(0, q1),
    b: arr.slice(q1, q2),
    c: arr.slice(q2, q3),
    d: arr.slice(q3),
  };
}

function buildStub(upstreamUrl) {
  _usedNames = new Set();

  const T = randomVar(); 

  const key = randomKey(64);
  const encrypted = xorEncrypt(upstreamUrl, key);
  const keyBytes = key.split("").map((c) => c.charCodeAt(0));

  const junkCount = randomInt(200, 300);
  const junkVars = Array.from({ length: junkCount }, () => randomVar());

  const fnCount = randomInt(60, 90);
  const fnNames = Array.from({ length: fnCount }, () => randomVar());

  const keySplit = quadSplitTable(keyBytes);
  const encSplit = quadSplitTable(encrypted);

  const realKeyVar  = randomVar();
  const realEncVar  = randomVar();
  const realOutVar  = randomVar();
  const loopI       = randomVar();
  const loopK       = randomVar();
  const decodeFnName = randomVar();
  const gameRefVar  = randomVar();
  const httpRefVar  = randomVar();
  const lsWrapVar   = randomVar();
  const lsRefVar    = randomVar();
  const callVar     = randomVar();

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

  const decodeFn = buildDecodeFunction(decodeFnName, T, realKeyVar, realEncVar, realOutVar, loopI, loopK);

  return `local ${T}={}

${deadVarLines.join("\n")}

${deadFnBlock}

${makeCallBlock(randomInt(40, 60))}

${makeDeadBlock(30, 50)}

${T}.${keySplit.va}={${keySplit.a.join(",")}};${T}.${keySplit.vb}={${keySplit.b.join(",")}};${T}.${keySplit.vc}={${keySplit.c.join(",")}};${T}.${keySplit.vd}={${keySplit.d.join(",")}}
${T}.${realKeyVar}=${T}.${keySplit.va}
for _,v in ipairs(${T}.${keySplit.vb}) do ${T}.${realKeyVar}[#${T}.${realKeyVar}+1]=v end
for _,v in ipairs(${T}.${keySplit.vc}) do ${T}.${realKeyVar}[#${T}.${realKeyVar}+1]=v end
for _,v in ipairs(${T}.${keySplit.vd}) do ${T}.${realKeyVar}[#${T}.${realKeyVar}+1]=v end

${makeDeadBlock(25, 40)}

${T}.${encSplit.va}={${encSplit.a.join(",")}};${T}.${encSplit.vb}={${encSplit.b.join(",")}};${T}.${encSplit.vc}={${encSplit.c.join(",")}};${T}.${encSplit.vd}={${encSplit.d.join(",")}}
${T}.${realEncVar}=${T}.${encSplit.va}
for _,v in ipairs(${T}.${encSplit.vb}) do ${T}.${realEncVar}[#${T}.${realEncVar}+1]=v end
for _,v in ipairs(${T}.${encSplit.vc}) do ${T}.${realEncVar}[#${T}.${realEncVar}+1]=v end
for _,v in ipairs(${T}.${encSplit.vd}) do ${T}.${realEncVar}[#${T}.${realEncVar}+1]=v end

${T}.${realOutVar}=""

${makeDeadBlock(30, 50)}

${makeCallBlock(randomInt(30, 50))}

${decodeFn}

${makeCallBlock(randomInt(30, 50))}

${makeDeadBlock(30, 50)}

${decodeFnName}()

${makeCallBlock(randomInt(30, 50))}

${makeDeadBlock(25, 40)}

${T}.${gameRefVar}=game;${T}.${httpRefVar}=${T}.${gameRefVar}[${httpGetKey}];${T}.${lsWrapVar}={loadstring};${T}.${lsRefVar}=${T}.${lsWrapVar}[1];${T}.${callVar}=${T}.${lsRefVar}(${T}.${httpRefVar}(${T}.${gameRefVar},${T}.${realOutVar}));${T}.${callVar}()`;
}

export { buildStub };