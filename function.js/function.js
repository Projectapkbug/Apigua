global.sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
global.totalreq = 0;
