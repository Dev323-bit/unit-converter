const $ = (id) => document.getElementById(id);
// Each value is the size of one unit in the group's base unit.
const UNITS = {
  Length: { m: 1, km: 1000, cm: 0.01, inch: 0.0254, foot: 0.3048, mile: 1609.344 },
  Weight: { kg: 1, g: 0.001, pound: 0.45359237, ounce: 0.028349523125 },
  Data: { MB: 1, KB: 1 / 1024, GB: 1024, TB: 1048576 },
  Temperature: { "°C": 0, "°F": 0, K: 0 },
};
const fill = (id, list) => $(id).replaceChildren(...list.map((v) => new Option(v)));

function convert() {
  const type = $("type").value, from = $("from").value, to = $("to").value;
  if ($("value").value === "") return ($("out").textContent = "");
  const v = Number($("value").value);
  let result;
  if (type === "Temperature") {
    const c = from === "°F" ? ((v - 32) * 5) / 9 : from === "K" ? v - 273.15 : v;
    result = to === "°F" ? (c * 9) / 5 + 32 : to === "K" ? c + 273.15 : c;
  } else {
    result = (v * UNITS[type][from]) / UNITS[type][to];
  }
  $("out").textContent = `${Number(result.toPrecision(10))} ${to}`;
}

function setType() {
  const list = Object.keys(UNITS[$("type").value]);
  fill("from", list);
  fill("to", list);
  $("to").selectedIndex = 1;
}

$("type").onchange = () => { setType(); convert(); };
$("value").oninput = convert;
$("from").onchange = convert;
$("to").onchange = convert;
$("swap").onclick = () => {
  [$("from").value, $("to").value] = [$("to").value, $("from").value];
  convert();
};
$("form").onsubmit = (e) => e.preventDefault();

fill("type", Object.keys(UNITS));
setType();
convert();