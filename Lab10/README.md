# Lab 10 – Odometry and gyroscope localization

I ran the physical robot twice along the same 15-segment route shaped like `66`. Both runs used the wheel encoders to estimate distance. The difference was how the robot estimated its heading.

| File | Description |
| --- | --- |
| [Lab10.qrs](./Lab10.qrs) | TRIK Studio program that drives the robot along the route and records sensor readings and estimated position. |
| [run_A_odometry.csv](./run_A_odometry.csv) | Recording from Run A, when heading was estimated from the difference between the left and right wheel distances. |
| [run_B_gyro.csv](./run_B_gyro.csv) | Recording from Run B, when heading was estimated by adding up the angle changes measured with the gyroscope. |
| [Lab10_analysis.ipynb](./Lab10_analysis.ipynb) | Colab notebook that loads both recordings, reconstructs the paths, and compares heading and distance errors for each segment. |

To reproduce the plots, open the notebook in Colab, run all cells, and select both CSV files together when prompted.
