Exploit and Fix Reflected XSS

What I Did

- Created a local XSS lab in Kali Linux.
- Demonstrated reflected XSS.
- Fixed the vulnerability using textContent.
- Tested the attack again after fixing it.

How to See It

- Open http://127.0.0.1:8000
- Observe the vulnerable version.
- Check the fixed version in Firefox.

What I Learnt

- Meaning of reflected XSS.
- How unsafe HTML output causes vulnerabilities.
- How textContent prevents HTML injection.
- Importance of secure coding.

Result

The attack worked before the fix and failed after the fix.

Environment: Oracle Kali Linux
