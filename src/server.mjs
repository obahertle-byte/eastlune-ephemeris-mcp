#!/usr/bin/env node
import readline from 'node:readline';
import { computeTenchusatsuVoid, computeTrueSolarTime, list2027SolarTerms } from './index.mjs';

const SERVER_INFO = { name: 'eastlune-ephemeris-mcp', version: '1.0.0' };

const TOOLS = [
  {
    name: 'compute_true_solar_time',
    description: 'Compute True Solar Time (longitude offset + Spencer 1971 Equation of Time) for any birth city and UTC timestamp.',
    inputSchema: {
      type: 'object',
      properties: {
        isoUtc: { type: 'string', description: 'UTC ISO timestamp, e.g. 1994-08-16T02:30:00Z' },
        longitudeDeg: { type: 'number', description: 'East positive longitude in degrees (e.g. 126.98 for Seoul, 139.69 for Tokyo, -74.01 for NYC)' },
        tzOffsetHours: { type: 'number', description: 'Civil timezone offset in hours (e.g. 9 for JST/KST, 8 for CST, -4 for EDT)' },
      },
      required: ['isoUtc', 'longitudeDeg', 'tzOffsetHours'],
    },
  },
  {
    name: 'compute_tenchusatsu_void',
    description: 'Compute the 6-group BaZi Void Branches (Xun Kong / Tenchusatsu / Gongmang) for any 60-Gapja Day Pillar.',
    inputSchema: {
      type: 'object',
      properties: {
        dayStemBranch: { type: 'string', description: '2-character Chinese stem-branch pillar (e.g. 甲子, 辛巳, 甲戌)' },
      },
      required: ['dayStemBranch'],
    },
  },
  {
    name: 'list_2027_solar_terms',
    description: 'Return key astronomical 2027 Solar Terms (Jieqi) UTC timestamps including Lichun (Start of Spring).',
    inputSchema: { type: 'object', properties: {} },
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function handleRequest(req) {
  const { id, method, params } = req;
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: SERVER_INFO },
    });
  }
  if (method === 'notifications/initialized') return;
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    try {
      const name = params?.name;
      const args = params?.arguments ?? {};
      let data;
      if (name === 'compute_true_solar_time') data = computeTrueSolarTime(args);
      else if (name === 'compute_tenchusatsu_void') data = computeTenchusatsuVoid(args);
      else if (name === 'list_2027_solar_terms') data = list2027SolarTerms();
      else throw new Error(`Unknown tool: ${name}`);
      return send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] },
      });
    } catch (err) {
      return send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: String(err?.message || err) }] },
      });
    }
  }
  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch {
    // ignore malformed line
  }
});
