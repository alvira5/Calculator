// Calculator JavaScript
                // State variables  
                let curr = '';
                let historyText = '';

                const display = document.querySelector('#display');
                const historyEl = document.querySelector('#history');

                function update() {
                        display.value = curr;
                        historyEl.textContent = historyText;
                }

                function append(value) {
                        // Prevent multiple operators in a row
                        if (/[*\/+\-%\.\-]$/.test(curr) && /[+\-*/%\.]/.test(value)) {
                                // replace last operator with new one (except when '.' or '%')
                                if (value === '.' || value === '%') {
                                        curr += value;
                                } else {
                                        curr = curr.slice(0, -1) + value;
                                }
                        } else {
                                curr += value;
                        }
                        update();
                }

                function clearAll() {
                        curr = '';
                        historyText = '';
                        update();
                }

                function backspace() {
                        curr = curr.slice(0, -1);
                        update();
                }

                function toggleSign() {
                        // Toggle sign of the last number in the expression
                        const re = /(-?\d*\.?\d+)$/;
                        const m = curr.match(re);
                        if (!m) return;
                        const num = m[1];
                        const start = m.index;
                        const toggled = (parseFloat(num) * -1).toString();
                        curr = curr.slice(0, start) + toggled;
                        update();
                }

                function percent() {
                        try {
                                if (curr === '') return;
                                // If the expression is a single number, divide by 100
                                if (/^[+-]?\d*\.?\d+$/.test(curr)) {
                                        curr = String(parseFloat(curr) / 100);
                                } else {
                                        // Try to evaluate safely replacing × and ÷
                                        let val = curr.replace(/×/g, '*').replace(/÷/g, '/');
                                        curr = String(eval(val) / 100);
                                }
                        } catch (e) {
                                curr = 'Error';
                                setTimeout(() => (curr = ''), 800);
                        }
                        update();
                }

                function evaluate() {
                        try {
                                if (curr.trim() === '') return;
                                // normalize display operators
                                const expr = curr.replace(/×/g, '*').replace(/÷/g, '/');
                                const result = eval(expr);
                                historyText = curr + ' =';
                                curr = String(result);
                        } catch (e) {
                                curr = 'Error';
                                setTimeout(() => (curr = ''), 800);
                        }
                        update();
                }

                // Button clicks
                document.querySelector('.button-grid').addEventListener('click', (e) => {
                        if (!e.target.matches('button')) return;
                        const btn = e.target;
                        const action = btn.dataset.action;
                        const value = btn.dataset.value;

                        if (action === 'clear') return clearAll();
                        if (action === 'backspace') return backspace();
                        if (action === 'evaluate') return evaluate();
                        if (value === '%') return percent();
                        if (value) return append(value);
                });

                // Keyboard support
                document.addEventListener('keydown', (e) => {
                        const key = e.key;
                        if ((/^[0-9]$/).test(key)) { append(key); e.preventDefault(); return; }
                        if (key === 'Enter') { evaluate(); e.preventDefault(); return; }
                        if (key === 'Backspace') { backspace(); e.preventDefault(); return; }
                        if (key === 'Escape') { clearAll(); e.preventDefault(); return; }
                        if (key === '.') { append('.'); e.preventDefault(); return; }
                        if (['+', '-', '*', '/', '%'].includes(key)) { append(key); e.preventDefault(); return; }
                });

                // initialize
                update();
        