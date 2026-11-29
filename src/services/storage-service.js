/**
 * src/services/storage-service.js
 * Abstração segura de armazenamento local (sacola de atendimento e preferência LGPD).
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function getJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function setJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage indisponível no modo privado
    }
  }

  function getFlag(key) {
    try {
      return Boolean(global.localStorage.getItem(key));
    } catch {
      return true;
    }
  }

  function setFlag(key) {
    try {
      global.localStorage.setItem(key, "1");
    } catch {
      // ignore
    }
  }

  Ellos.storageService = {
    getJson,
    setJson,
    getFlag,
    setFlag
  };
})(window);
