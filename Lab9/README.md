# Lab 9 — Gyroscope Parameters

I used Option A to test the robot’s gyroscope. I recorded data with the robot stationary and during sine and square-wave turns. I used the wheel encoders as a reference for the robot’s heading.

## Files

| File | Purpose |
|---|---|
| [lab9_gyro.qrs](lab9_gyro.qrs) | TRIK Studio project for the robot’s motion and data logging. |
| [lab9_gyro.js](lab9_gyro.js) | JavaScript version of the program that runs on the robot. |
| [lab9_gyro.csv](lab9_gyro.csv) | Data recorded on the robot, including timestamps, gyro readings, encoder angles, motor commands, and phase labels. |
| [gyro_analysis.ipynb](gyro_analysis.ipynb) | Colab notebook where I estimated the gyro parameters, compared gyro and encoder headings, and tested a simulated gyro. |

## Conclusion

I estimated the gyro bias while the robot was still. Subtracting it reduced the three-minute heading drift from 76.6° to 4.2°. During the fastest turns, the gyro clipped at about −286.4°/s and +286.7°/s, which helps explain why its heading differed more from the encoder heading at high power.
