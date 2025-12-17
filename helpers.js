export async function run(year, day) {
  console.log(`Year: ${year}\nDay: ${day}\n`);
  const { run: runDay } = await import(`./${year}/${day}/run.js`);
  runDay();
  console.log();
}
