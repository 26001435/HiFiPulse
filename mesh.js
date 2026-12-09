/* Illustrative, keyboard-operable research-loop mesh. No network or location data. */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var ns = 'http://www.w3.org/2000/svg';
    var stages = [
      { name: 'Measure', detail: 'Opt-in tests give a place, network and time context. One result is not a coverage map.', focus: [1, 4, 7] },
      { name: 'Explain', detail: 'Compare repeat observations and investigate the cause; a browser test cannot measure radio signal.', focus: [2, 3, 5, 6] },
      { name: 'Verify', detail: 'Compare a proposed response with a baseline and control. Report null results and nearby-seat effects.', focus: [0, 4, 8] }
    ];
    var points = [
      [28, 35], [112, 22], [205, 39],
      [48, 112], [125, 105], [222, 119],
      [26, 187], [112, 179], [211, 195]
    ];
    var links = [[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5],[3,6],[4,7],[5,8],[6,7],[7,8],[0,4],[2,4],[4,6],[4,8]];
    function element(tag, attrs) {
      var node = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
      return node;
    }
    document.querySelectorAll('.concept-mesh').forEach(function (root) {
      var svg = root.querySelector('svg');
      var buttons = Array.from(root.querySelectorAll('[data-mesh-stage]'));
      var text = root.querySelector('.mesh-caption');
      var nodes = [];
      var paths = [];
      links.forEach(function (pair) {
        var line = element('line', { x1: points[pair[0]][0], y1: points[pair[0]][1],
          x2: points[pair[1]][0], y2: points[pair[1]][1], class: 'mesh-link' });
        svg.appendChild(line);
        paths.push({ line: line, pair: pair });
      });
      points.forEach(function (point) {
        var circle = element('circle', { cx: point[0], cy: point[1], r: 5, class: 'mesh-node' });
        svg.appendChild(circle);
        nodes.push(circle);
      });
      function select(index) {
        var stage = stages[index];
        var active = new Set(stage.focus);
        nodes.forEach(function (node, i) { node.classList.toggle('is-active', active.has(i)); });
        paths.forEach(function (item) {
          item.line.classList.toggle('is-active', active.has(item.pair[0]) && active.has(item.pair[1]));
        });
        buttons.forEach(function (button, i) { button.setAttribute('aria-pressed', String(i === index)); });
        text.textContent = stage.name + ' — ' + stage.detail;
      }
      buttons.forEach(function (button, i) {
        button.addEventListener('click', function () { select(i); });
      });
      select(0);
    });
  });
})();
