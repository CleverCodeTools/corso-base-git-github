const f = (n: number): number => n <= 1 ? 1 : n * f(n - 1);
document.getElementById('b')!.onclick = () => document.getElementById('r')!.textContent = `${f(+(document.getElementById('n') as HTMLInputElement).value)}`;
