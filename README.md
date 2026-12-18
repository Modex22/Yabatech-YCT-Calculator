# yabatech-calc

An admission aggregate calculator for Yaba college of technology.

## How it works

The calculator estimates a YABATECH admission aggregate on a 100-point scale using the standard 60/30/10 model.

**Inputs**
- **UTME (JAMB) score:** 0 to 400. Out-of-range or empty values are rejected.
- **Five O'Level subjects:** Subject 1 is English Language, Subject 2 is Mathematics, and Subjects 3-5 are other relevant subjects.
- **Number of sittings:** 1 or 2.

**Grade points**

| Grade | Points |
|-------|--------|
| A1 | 6.0 |
| B2 | 5.0 |
| B3 | 4.5 |
| C4 | 4.0 |
| C5 | 3.5 |
| C6 | 3.0 |
| D7 / E8 / F9 | 0 |

A warning is shown if any subject is below C6, since that disqualifies admission.

**Formula**
- JAMB points = (UTME score / 400) x 60
- O'Level points = sum of the five grade points (max 30)
- Sitting points = 10 for one sitting, 5 for two sittings
- Total aggregate = JAMB + O'Level + sitting points, rounded to 2 decimal places

Click **Calculate** to see the breakdown card (JAMB /60, O'Level /30, Sitting /10, Final /100). After the first calculation it updates live as you change inputs. **Reset** clears everything.

> This is an estimated screening calculation and is subject to official YABATECH admission updates.

## Technologies Used
- HTML
- CSS
- JavaScript
 

## Hosted app

The hosted app can be visited [here](https://yabatech-yct-calculator-production.up.railway.app).