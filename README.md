# ThermoCity
### Urban Cooling & Tree Placement Optimization

**Every tree counts. Every degree matters.**

ThermoCity is a computational science research prototype
developed for the Computational Science Challenge 2026.
It explores how strategic urban tree placement can reduce
modeled heat exposure under limited planting resources.

## Project Entrant

**Cheska Mikaella Supangan**

Independent First-Year College Student & Young Researcher

Philippines

## Project Overview

ThermoCity integrates mathematical modeling, spatial
simulation, equity-adjusted heat exposure assessment,
and greedy optimization into an interactive computational
decision-support platform.

The application compares optimized, uniformly spaced,
and random tree placement strategies within a reproducible
synthetic urban environment.

## Research Question

Under a fixed tree budget, how much can a deterministic
population- and vulnerability-weighted greedy optimization
algorithm reduce modeled heat exposure relative to random
and uniform tree placement?

## Scientific Methodology

The computational model uses a 24 × 18 synthetic urban
grid consisting of 432 cells, with generated temperature,
population, greenery, impervious surfaces, vulnerability
scores, and planting eligibility.

The model incorporates:

- Seeded synthetic urban environment generation
- Gaussian distance-decaying cooling
- Equity-adjusted heat exposure optimization
- Deterministic greedy optimization
- Farthest-point uniform placement
- Forty reproducible random placement trials
- Computational sensitivity analysis

Tree cooling is capped at 3°C per cell. All spatial
distances are expressed in grid units.

The greedy algorithm selects eligible planting locations
according to their marginal reduction in the weighted
heat exposure objective.

The algorithm is a computational heuristic and does not
guarantee an exact global optimum.

## Computational Results

The default benchmark uses:

| Parameter | Value |
|---|---:|
| Scenario seed | 42 |
| Grid cells | 432 |
| Eligible planting sites | 169 |
| Synthetic population | 32,782 |
| Tree budget | 18 |
| Heat scenario | +1.0°C |
| Assumed cooling strength | 1.30°C |
| Gaussian cooling scale | 1.65 grid units |
| Exposure threshold | 34°C |
| Equity priority | 1.00 |

### Planting Strategy Comparison

| Strategy | Modeled Exposure Reduction |
|---|---:|
| Greedy optimization | 59.27% |
| Uniform placement | 26.15% |
| Random placement mean (40 trials) | 30.01% |

The greedy strategy exceeded the best of the 40 random
trials by approximately 16.03 percentage points.

### Sensitivity Analysis

| Cooling Strength | Greedy | Uniform | Random Mean |
|---|---:|---:|---:|
| 0.65°C | 35.2% | 14.2% | 16.7% |
| 1.30°C | 59.3% | 26.1% | 30.0% |
| 1.95°C | 70.3% | 36.2% | 40.2% |

The greedy strategy consistently achieved the greatest
modeled weighted exposure reduction across the three
tested cooling scenarios.

These findings are conditional on the synthetic model
and its assumptions. They do not represent measured
temperature reductions in an actual city.

## Application Features

- Interactive urban cooling simulation
- Adjustable tree planting budget
- Configurable heat and cooling assumptions
- Equity-based prioritization
- Before-and-after temperature heatmaps
- Planting strategy comparison
- Reproducible computational experiments
- Sensitivity analysis
- Cell-level CSV data export
- Complete experiment JSON export
- Scientific methodology documentation
- Built-in computational consistency checks

## Technologies Used

- HTML5
- CSS3
- JavaScript ES Modules
- HTML Canvas
- Mathematical Modeling
- Gaussian Cooling Model
- Greedy Optimization Algorithm
- Computational Simulation
- Statistical Sensitivity Analysis

The application requires no paid APIs or external datasets.

## Live Application

Access ThermoCity at https://mschaella.github.io/ThermoCity/

No installation is required. All computational experiments run directly in the browser.

## Running ThermoCity Locally

### Option 1: Visual Studio Code

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension.
3. Open dist/index.html.
4. Select Open with Live Server.
5. The application will open in a web browser.

### Option 2: Python HTTP Server

If Python is installed, open a terminal in the project
directory and run:

    python -m http.server 8000

On Windows, the following command may also be available:

    py -m http.server 8000

Open http://localhost:8000/dist/ in your browser.

### Optional Automated Testing

If Node.js is installed, run:

    node test.mjs

This executes the included automated model tests.

## Project Structure

    ThermoCity_Source/
    ├── dist/
    │   ├── index.html
    │   ├── style.css
    │   ├── model.mjs
    │   └── app.mjs
    ├── docs/
    │   ├── default-results.json
    │   ├── ThermoCity_cells.csv
    │   └── ThermoCity_experiment.json
    ├── index.html
    ├── .nojekyll
    ├── test.mjs
    └── README.md

## Computational Reproducibility

The documentation folder contains the original reference
benchmark, the exported cell-level synthetic dataset, and
the complete default experiment results.

The participant performed browser-based benchmark
experiments, sensitivity analysis, interactive budget
testing, and repeated CSV and JSON exports.

Repeated default-scenario exports were verified with
ChatGPT assistance and produced identical file contents.

Independent recalculations performed with ChatGPT
assistance confirmed consistency between the exported
data and the reported weighted exposure reductions.

The original automated test results are preserved in
docs/default-results.json.

## Research Limitations

ThermoCity is an exploratory computational prototype.
Its environmental and population data are synthetic,
and its numerical parameters have not been calibrated
against real-world urban measurements.

The model does not explicitly account for tree species,
canopy geometry, wind, humidity, detailed building shadows,
pedestrian movement, or actual planting and maintenance
costs.

Its equity-adjusted objective is a modeled exposure score,
not a validated medical risk or thermal comfort index.

The application is intended for research exploration
and educational decision-support rather than direct
implementation of urban planting policies.

## Future Development

Future research may include:

- Integration of real-world geospatial datasets
- Calibration using measured environmental conditions
- Tree species and canopy-specific cooling parameters
- Detailed urban geometry and shading models
- Additional optimization strategies
- Stakeholder consultation and field validation

## Scientific Foundations and References

Estacio, I., Hadfi, R., Blanco, A., Ito, T., & Babaan, J.
(2022). Optimization of tree positioning to maximize
walking in urban outdoor spaces: A modeling and simulation
framework. *Sustainable Cities and Society, 86*, 104105.
https://doi.org/10.1016/j.scs.2022.104105

Janků, Z., Belda, M., Bureš, M., Krč, P., Lehnert, M.,
Resler, J., Řezníček, H., Krayenhoff, E. S., Krüger, E.,
& Geletič, J. (2024). Towards climate-responsible tree
positioning: Detailed effects of trees on heat exposure
in complex urban environments. *Urban Forestry & Urban
Greening, 101*, 128500.
https://doi.org/10.1016/j.ufug.2024.128500

These publications provide conceptual foundations for
distance-based cooling and strategic urban tree placement.

ThermoCity uses its own simplified synthetic modeling
assumptions and does not reproduce the empirical models
or calibrated numerical parameters of either study.

## AI Assistance Disclosure

ChatGPT was used substantially in initial concept
development, mathematical model development, software
implementation, interface design, and documentation.

The participant's contributions include project direction,
local deployment, interface customization, scientific
terminology and documentation refinement, computational
experiment execution, interactive scenario testing,
data export testing, and competition preparation.

ChatGPT also assisted in reviewing exported computational
results, verifying numerical consistency, and refining
the research documentation.

The participant is responsible for understanding,
presenting, and accurately communicating the project,
including its methodology, results, and limitations.

---

**ThermoCity — Computational Science Challenge 2026**

Computational science research prototype.
All results are simulated.
