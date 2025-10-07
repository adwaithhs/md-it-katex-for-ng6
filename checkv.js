const NODE_MAJOR_VERSION = process.versions.node.split('.')[0];
if (NODE_MAJOR_VERSION != 22) {
  throw new Error('Requires Node v22');
}
