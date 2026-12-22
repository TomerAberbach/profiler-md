# Trace diff

Recorded 32,792 events over 28.86s → 15.78s (-13.085s, -45.3%).

| Category | Change |    Delta |     % |            Time |  Count |
| -------- | -----: | -------: | ----: | --------------: | -----: |
| Script   | -45.3% | -12.960s | 99.1% | 28.59s → 15.63s | 32,790 |
| Other    |      — |        — |     — |               — |      2 |

## Threads

Threads with the largest change in time in spans.

| Change |    Delta |     % |            Time |  Count | Thread                         |
| -----: | -------: | ----: | --------------: | -----: | ------------------------------ |
| -45.3% | -12.960s | 99.1% | 28.59s → 15.63s | 32,790 | `python / thread 399 (python)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Script

|  Change |   Delta |     % |          Time | Count |          Mean |            Max | Span         |
| ------: | ------: | ----: | ------------: | ----: | ------------: | -------------: | ------------ |
| +112.3% | +0.93ms | <0.1% | 0.8ms → 1.8ms |   245 | 3.4µs → 7.2µs | 19.8µs → 1.3ms | `TBackward0` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Script

| Change |     Delta |             % |              Time | Count |            Mean |               Max | Span                                                         |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | ----------------: | ------------------------------------------------------------ |
| -29.2% |   -4.473s | 53.2% → 68.9% |   15.34s → 10.87s |   735 | 20.9ms → 14.8ms | 419.8ms → 409.0ms | `aten::mm`                                                   |
| -80.8% |   -1.994s |   8.6% → 3.0% |   2.47s → 473.9ms |   625 |   3.9ms → 0.8ms |   49.0ms → 16.5ms | `aten::mul_`                                                 |
| -77.6% |   -1.480s |   6.6% → 2.7% |   1.91s → 428.1ms |   375 |   5.1ms → 1.1ms |   83.7ms → 17.2ms | `aten::lerp_`                                                |
| -69.4% | -622.04ms |   3.1% → 1.7% | 896.8ms → 274.8ms |   375 |   2.4ms → 0.7ms |   44.8ms → 11.9ms | `aten::addcdiv_`                                             |
| -64.8% | -509.96ms |   2.7% → 1.8% | 787.5ms → 277.5ms |   375 |   2.1ms → 0.7ms |   36.2ms → 12.7ms | `aten::sqrt`                                                 |
| -64.2% | -494.47ms |   2.7% → 1.7% | 770.0ms → 275.5ms |   375 |   2.1ms → 0.7ms |   28.8ms → 13.4ms | `aten::addcmul_`                                             |
| -69.3% | -486.74ms |   2.4% → 1.4% | 702.4ms → 215.7ms |   375 |   1.9ms → 0.6ms |    33.2ms → 6.5ms | `aten::div`                                                  |
| -42.1% | -413.22ms |   3.4% → 3.6% | 981.0ms → 567.8ms |   870 |   1.1ms → 0.7ms |   40.8ms → 29.6ms | `aten::add_`                                                 |
| -64.9% | -382.82ms |   2.0% → 1.3% | 590.3ms → 207.4ms |   205 |   2.9ms → 1.0ms |   36.6ms → 11.5ms | `aten::fill_`                                                |
| -60.3% | -351.10ms |   2.0% → 1.5% | 581.9ms → 230.8ms |   130 |   4.5ms → 1.8ms |   75.0ms → 22.3ms | `aten::add`                                                  |
| -63.1% | -234.99ms |   1.3% → 0.9% | 372.4ms → 137.4ms |    60 |   6.2ms → 2.3ms |   25.4ms → 15.4ms | `aten::cat`                                                  |
| -64.6% | -223.84ms |   1.2% → 0.8% | 346.6ms → 122.8ms |     5 | 69.3ms → 24.6ms |   93.6ms → 32.0ms | `Optimizer.step#AdamW.step`                                  |
| -45.5% | -153.39ms |          1.2% | 337.2ms → 183.8ms |    60 |   5.6ms → 3.1ms |   15.4ms → 10.6ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |
| -64.1% | -141.65ms |   0.8% → 0.5% |  220.8ms → 79.2ms |     5 | 44.2ms → 15.8ms |   55.1ms → 18.4ms | `ProfilerStep`                                               |
| -24.0% | -113.53ms |   1.6% → 2.3% | 472.4ms → 358.9ms |   125 |   3.8ms → 2.9ms |   12.9ms → 17.7ms | `aten::native_layer_norm_backward`                           |
| -28.9% |  -98.34ms |   1.2% → 1.5% | 339.8ms → 241.5ms |    60 |   5.7ms → 4.0ms |   29.9ms → 14.8ms | `aten::gelu_backward`                                        |
| -51.6% |  -93.10ms |          0.6% |  180.4ms → 87.3ms |    60 |   3.0ms → 1.5ms |    12.5ms → 9.6ms | `aten::gelu`                                                 |
| -36.7% |  -92.31ms |   0.9% → 1.0% | 251.3ms → 159.0ms |    60 |   4.2ms → 2.6ms |   14.3ms → 10.5ms | `aten::_scaled_dot_product_flash_attention_for_cpu`          |
| -36.3% |  -78.58ms |   0.8% → 0.9% | 216.6ms → 138.0ms |   125 |   1.7ms → 1.1ms |   10.3ms → 11.6ms | `aten::native_layer_norm`                                    |
| -65.3% |  -77.20ms |   0.4% → 0.3% |  118.2ms → 41.0ms |   245 |   0.5ms → 0.2ms |     9.4ms → 2.1ms | `autograd::engine::evaluate_function: MmBackward0`           |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `TBackward0`

|  Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent                                            |
| ------: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ------------------------------------------------- |
| +112.3% | +0.93ms | 100.0% | 0.8ms → 1.8ms |   245 | 3.4µs → 7.2µs | 19.8µs → 1.3ms | `autograd::engine::evaluate_function: TBackward0` |

##### `aten::mm`

| Change |   Delta |             % |           Time | Count |            Mean |               Max | Parent         |
| -----: | ------: | ------------: | -------------: | ----: | --------------: | ----------------: | -------------- |
| -27.2% | -3.410s | 81.8% → 84.1% | 12.55s → 9.14s |   490 | 25.6ms → 18.7ms | 419.8ms → 409.0ms | `MmBackward0`  |
| -38.2% | -1.063s | 18.2% → 15.9% |  2.79s → 1.72s |   245 |  11.4ms → 7.0ms |  131.6ms → 56.9ms | `aten::matmul` |

##### `aten::mul_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | --------------------------- |
| -80.8% | -1.994s | 100.0% | 2.47s → 473.9ms |   625 | 3.9ms → 0.8ms | 49.0ms → 16.5ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | --------------------------- |
| -77.6% | -1.480s | 100.0% | 1.91s → 428.1ms |   375 | 5.1ms → 1.1ms | 83.7ms → 17.2ms | `Optimizer.step#AdamW.step` |

##### `aten::addcdiv_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -69.4% | -622.04ms | 100.0% | 896.8ms → 274.8ms |   375 | 2.4ms → 0.7ms | 44.8ms → 11.9ms | `Optimizer.step#AdamW.step` |

##### `aten::sqrt`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -64.8% | -509.96ms | 100.0% | 787.5ms → 277.5ms |   375 | 2.1ms → 0.7ms | 36.2ms → 12.7ms | `Optimizer.step#AdamW.step` |

##### `aten::addcmul_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -64.2% | -494.47ms | 100.0% | 770.0ms → 275.5ms |   375 | 2.1ms → 0.7ms | 28.8ms → 13.4ms | `Optimizer.step#AdamW.step` |

##### `aten::div`

| Change |     Delta |      % |              Time | Count |          Mean |            Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | -------------: | --------------------------- |
| -69.3% | -486.74ms | 100.0% | 702.4ms → 215.7ms |   375 | 1.9ms → 0.6ms | 33.2ms → 6.5ms | `Optimizer.step#AdamW.step` |

##### `aten::add_`

| Change |     Delta |             % |              Time | Count |          Mean |             Max | Parent                                                          |
| -----: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | --------------------------------------------------------------- |
| -45.4% | -357.90ms | 80.4% → 75.9% | 788.9ms → 431.0ms |   750 | 1.1ms → 0.6ms | 40.8ms → 29.6ms | `Optimizer.step#AdamW.step`                                     |
| -28.8% |  -55.32ms | 19.6% → 24.1% | 192.1ms → 136.8ms |   120 | 1.6ms → 1.1ms | 11.5ms → 19.2ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `aten::fill_`

|  Change |     Delta |             % |              Time | Count |          Mean |             Max | Parent            |
| ------: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | ----------------- |
|  -66.1% | -387.21ms | 99.3% → 95.8% | 585.9ms → 198.7ms |   195 | 3.0ms → 1.0ms | 36.6ms → 11.5ms | `aten::zero_`     |
| +101.1% |   +4.41ms |   0.7% → 4.2% |     4.4ms → 8.8ms |     5 | 0.9ms → 1.8ms |   1.4ms → 7.2ms | `aten::sum`       |
|  -67.3% |  -17.26µs |         <0.1% |    25.6µs → 8.4µs |     5 | 5.1µs → 1.7µs |  11.5µs → 1.8µs | `aten::ones_like` |

##### `aten::add`

| Change |     Delta |             % |              Time | Count |            Mean |             Max | Parent                                                    |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | --------------: | --------------------------------------------------------- |
| -72.9% | -224.28ms | 52.8% → 36.1% |  307.5ms → 83.2ms |     5 | 61.5ms → 16.6ms | 75.0ms → 22.3ms | `autograd::engine::evaluate_function: EmbeddingBackward0` |
| -46.2% | -126.82ms | 47.2% → 63.9% | 274.4ms → 147.6ms |   125 |   2.2ms → 1.2ms | 12.9ms → 12.2ms | `ProfilerStep`                                            |

##### `aten::cat`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent           |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ---------------- |
| -63.1% | -234.99ms | 100.0% | 372.4ms → 137.4ms |    60 | 6.2ms → 2.3ms | 25.4ms → 15.4ms | `SplitBackward0` |

##### `Optimizer.step#AdamW.step`

| Change |     Delta |      % |              Time | Count |            Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ----: | --------------: | --------------: | -------------- |
| -64.6% | -223.84ms | 100.0% | 346.6ms → 122.8ms |     5 | 69.3ms → 24.6ms | 93.6ms → 32.0ms | `ProfilerStep` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                                          |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ----------------------------------------------- |
| -45.5% | -153.39ms | 100.0% | 337.2ms → 183.8ms |    60 | 5.6ms → 3.1ms | 15.4ms → 10.6ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::native_layer_norm_backward`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                     |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | -------------------------- |
| -24.0% | -113.53ms | 100.0% | 472.4ms → 358.9ms |   125 | 3.8ms → 2.9ms | 12.9ms → 17.7ms | `NativeLayerNormBackward0` |

##### `aten::gelu_backward`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Parent          |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------- |
| -28.9% | -98.34ms | 100.0% | 339.8ms → 241.5ms |    60 | 5.7ms → 4.0ms | 29.9ms → 14.8ms | `GeluBackward0` |

##### `aten::gelu`

| Change |    Delta |      % |             Time | Count |          Mean |            Max | Parent         |
| -----: | -------: | -----: | ---------------: | ----: | ------------: | -------------: | -------------- |
| -51.6% | -93.10ms | 100.0% | 180.4ms → 87.3ms |    60 | 3.0ms → 1.5ms | 12.5ms → 9.6ms | `ProfilerStep` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Parent                               |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------------ |
| -36.7% | -92.31ms | 100.0% | 251.3ms → 159.0ms |    60 | 4.2ms → 2.6ms | 14.3ms → 10.5ms | `aten::scaled_dot_product_attention` |

##### `aten::native_layer_norm`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Parent             |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------ |
| -36.3% | -78.58ms | 100.0% | 216.6ms → 138.0ms |   125 | 1.7ms → 1.1ms | 10.3ms → 11.6ms | `aten::layer_norm` |

##### `autograd::engine::evaluate_function: MmBackward0`

| Change |    Delta |      % |             Time | Count |          Mean |           Max | Parent         |
| -----: | -------: | -----: | ---------------: | ----: | ------------: | ------------: | -------------- |
| -65.3% | -77.20ms | 100.0% | 118.2ms → 41.0ms |   245 | 0.5ms → 0.2ms | 9.4ms → 2.1ms | `ProfilerStep` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Script

| Change |   Delta |            % |            Time | Count |          Mean |           Max | Span        |
| -----: | ------: | -----------: | --------------: | ----: | ------------: | ------------: | ----------- |
|  +5.4% | +0.56ms | <0.1% → 0.1% | 10.4ms → 11.0ms |     5 | 2.1ms → 2.2ms | 3.9ms → 7.7ms | `aten::sum` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Script

| Change |     Delta |             % |              Time | Count |            Mean |               Max | Span                                                                                 |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | ----------------: | ------------------------------------------------------------------------------------ |
| -45.3% |  -12.960s |         99.1% |   28.59s → 15.63s |     5 |   5.72s → 3.13s |     5.94s → 3.41s | `ProfilerStep`                                                                       |
| -71.0% |   -6.206s | 30.3% → 16.0% |     8.74s → 2.53s |     5 | 1.75s → 506.2ms |   2.17s → 980.0ms | `Optimizer.step#AdamW.step`                                                          |
| -29.2% |   -4.474s | 53.2% → 68.9% |   15.34s → 10.87s |   735 | 20.9ms → 14.8ms | 419.8ms → 409.0ms | `aten::mm`                                                                           |
| -27.6% |   -3.508s | 44.1% → 58.4% |    12.72s → 9.22s |   245 | 51.9ms → 37.6ms | 723.8ms → 680.9ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| -27.2% |   -3.431s | 43.7% → 58.2% |    12.61s → 9.17s |   245 | 51.5ms → 37.4ms | 714.4ms → 680.1ms | `MmBackward0`                                                                        |
| -80.6% |   -2.004s |   8.6% → 3.1% |   2.49s → 482.9ms |   625 |   4.0ms → 0.8ms |   49.1ms → 16.6ms | `aten::mul_`                                                                         |
| -77.6% |   -1.480s |   6.6% → 2.7% |   1.91s → 428.1ms |   375 |   5.1ms → 1.1ms |   83.7ms → 17.2ms | `aten::lerp_`                                                                        |
| -38.6% |   -1.096s |  9.8% → 11.0% |     2.84s → 1.74s |   245 |  11.6ms → 7.1ms |  131.8ms → 57.0ms | `aten::linear`                                                                       |
| -38.5% |   -1.087s |  9.8% → 11.0% |     2.82s → 1.74s |   245 |  11.5ms → 7.1ms |  131.7ms → 56.9ms | `aten::matmul`                                                                       |
| -69.4% | -622.04ms |   3.1% → 1.7% | 896.8ms → 274.8ms |   375 |   2.4ms → 0.7ms |   44.8ms → 11.9ms | `aten::addcdiv_`                                                                     |
| -64.8% | -509.96ms |   2.7% → 1.8% | 787.5ms → 277.5ms |   375 |   2.1ms → 0.7ms |   36.2ms → 12.7ms | `aten::sqrt`                                                                         |
| -69.2% | -500.15ms |   2.5% → 1.4% | 722.7ms → 222.5ms |   375 |   1.9ms → 0.6ms |    33.2ms → 6.5ms | `aten::div`                                                                          |
| -64.2% | -494.47ms |   2.7% → 1.7% | 770.0ms → 275.5ms |   375 |   2.1ms → 0.7ms |   28.8ms → 13.4ms | `aten::addcmul_`                                                                     |
| -42.3% | -424.88ms |   3.5% → 3.7% |   1.01s → 580.4ms |   870 |   1.2ms → 0.7ms |   40.9ms → 29.6ms | `aten::add_`                                                                         |
| -54.4% | -421.02ms |   2.7% → 2.2% | 773.8ms → 352.8ms |    60 |  12.9ms → 5.9ms |   31.5ms → 21.0ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |
| -53.8% | -400.13ms |   2.6% → 2.2% | 744.4ms → 344.3ms |    60 |  12.4ms → 5.7ms |   30.8ms → 20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0`                                      |
| -53.7% | -399.27ms |   2.6% → 2.2% | 742.9ms → 343.7ms |    60 |  12.4ms → 5.7ms |   30.8ms → 20.9ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward`                         |
| -66.0% | -388.81ms |   2.0% → 1.3% | 589.0ms → 200.2ms |   320 |   1.8ms → 0.6ms |   36.6ms → 11.5ms | `aten::zero_`                                                                        |
| -64.9% | -382.82ms |   2.0% → 1.3% | 590.3ms → 207.4ms |   205 |   2.9ms → 1.0ms |   36.6ms → 11.5ms | `aten::fill_`                                                                        |
| -65.4% | -364.06ms |   1.9% → 1.2% | 556.6ms → 192.5ms |   190 |   2.9ms → 1.0ms |   36.7ms → 11.6ms | `aten::zeros`                                                                        |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `ProfilerStep`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Attribute | Value |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------- | ----- |
| -54.0% | -3.031s | 19.7% → 16.6% | 5.62s → 2.59s |     1 | 5.62s → 2.59s | 5.62s → 2.59s | `step`    | `11`  |
| -46.1% | -2.621s | 19.9% → 19.6% | 5.69s → 3.07s |     1 | 5.69s → 3.07s | 5.69s → 3.07s | `step`    | `12`  |
| -42.6% | -2.532s | 20.8% → 21.8% | 5.94s → 3.41s |     1 | 5.94s → 3.41s | 5.94s → 3.41s | `step`    | `10`  |
| -42.1% | -2.471s | 20.5% → 21.7% | 5.87s → 3.40s |     1 | 5.87s → 3.40s | 5.87s → 3.40s | `step`    | `13`  |
| -42.2% | -2.306s | 19.1% → 20.2% | 5.47s → 3.16s |     1 | 5.47s → 3.16s | 5.47s → 3.16s | `step`    | `14`  |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `aten::sum`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread                         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ------------------------------ |
|  +5.4% | +0.56ms | 100.0% | 10.4ms → 11.0ms |     5 | 2.1ms → 2.2ms | 3.9ms → 7.7ms | `python / thread 399 (python)` |

##### `ProfilerStep`

| Change |    Delta |      % |            Time | Count |          Mean |           Max | Thread                         |
| -----: | -------: | -----: | --------------: | ----: | ------------: | ------------: | ------------------------------ |
| -45.3% | -12.960s | 100.0% | 28.59s → 15.63s |     5 | 5.72s → 3.13s | 5.94s → 3.41s | `python / thread 399 (python)` |

##### `Optimizer.step#AdamW.step`

| Change |   Delta |      % |          Time | Count |            Mean |             Max | Thread                         |
| -----: | ------: | -----: | ------------: | ----: | --------------: | --------------: | ------------------------------ |
| -71.0% | -6.206s | 100.0% | 8.74s → 2.53s |     5 | 1.75s → 506.2ms | 2.17s → 980.0ms | `python / thread 399 (python)` |

##### `aten::mm`

| Change |   Delta |      % |            Time | Count |            Mean |               Max | Thread                         |
| -----: | ------: | -----: | --------------: | ----: | --------------: | ----------------: | ------------------------------ |
| -29.2% | -4.474s | 100.0% | 15.34s → 10.87s |   735 | 20.9ms → 14.8ms | 419.8ms → 409.0ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: MmBackward0`

| Change |   Delta |      % |           Time | Count |            Mean |               Max | Thread                         |
| -----: | ------: | -----: | -------------: | ----: | --------------: | ----------------: | ------------------------------ |
| -27.6% | -3.508s | 100.0% | 12.72s → 9.22s |   245 | 51.9ms → 37.6ms | 723.8ms → 680.9ms | `python / thread 399 (python)` |

##### `MmBackward0`

| Change |   Delta |      % |           Time | Count |            Mean |               Max | Thread                         |
| -----: | ------: | -----: | -------------: | ----: | --------------: | ----------------: | ------------------------------ |
| -27.2% | -3.431s | 100.0% | 12.61s → 9.17s |   245 | 51.5ms → 37.4ms | 714.4ms → 680.1ms | `python / thread 399 (python)` |

##### `aten::mul_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Thread                         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ------------------------------ |
| -80.6% | -2.004s | 100.0% | 2.49s → 482.9ms |   625 | 4.0ms → 0.8ms | 49.1ms → 16.6ms | `python / thread 399 (python)` |

##### `aten::lerp_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Thread                         |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ------------------------------ |
| -77.6% | -1.480s | 100.0% | 1.91s → 428.1ms |   375 | 5.1ms → 1.1ms | 83.7ms → 17.2ms | `python / thread 399 (python)` |

##### `aten::linear`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Thread                         |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | ------------------------------ |
| -38.6% | -1.096s | 100.0% | 2.84s → 1.74s |   245 | 11.6ms → 7.1ms | 131.8ms → 57.0ms | `python / thread 399 (python)` |

##### `aten::matmul`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Thread                         |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | ------------------------------ |
| -38.5% | -1.087s | 100.0% | 2.82s → 1.74s |   245 | 11.5ms → 7.1ms | 131.7ms → 56.9ms | `python / thread 399 (python)` |

##### `aten::addcdiv_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -69.4% | -622.04ms | 100.0% | 896.8ms → 274.8ms |   375 | 2.4ms → 0.7ms | 44.8ms → 11.9ms | `python / thread 399 (python)` |

##### `aten::sqrt`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -64.8% | -509.96ms | 100.0% | 787.5ms → 277.5ms |   375 | 2.1ms → 0.7ms | 36.2ms → 12.7ms | `python / thread 399 (python)` |

##### `aten::div`

| Change |     Delta |      % |              Time | Count |          Mean |            Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | -------------: | ------------------------------ |
| -69.2% | -500.15ms | 100.0% | 722.7ms → 222.5ms |   375 | 1.9ms → 0.6ms | 33.2ms → 6.5ms | `python / thread 399 (python)` |

##### `aten::addcmul_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -64.2% | -494.47ms | 100.0% | 770.0ms → 275.5ms |   375 | 2.1ms → 0.7ms | 28.8ms → 13.4ms | `python / thread 399 (python)` |

##### `aten::add_`

| Change |     Delta |      % |            Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | --------------: | ----: | ------------: | --------------: | ------------------------------ |
| -42.3% | -424.88ms | 100.0% | 1.01s → 580.4ms |   870 | 1.2ms → 0.7ms | 40.9ms → 29.6ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | ------------------------------ |
| -54.4% | -421.02ms | 100.0% | 773.8ms → 352.8ms |    60 | 12.9ms → 5.9ms | 31.5ms → 21.0ms | `python / thread 399 (python)` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | ------------------------------ |
| -53.8% | -400.13ms | 100.0% | 744.4ms → 344.3ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `python / thread 399 (python)` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | ------------------------------ |
| -53.7% | -399.27ms | 100.0% | 742.9ms → 343.7ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `python / thread 399 (python)` |

##### `aten::zero_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -66.0% | -388.81ms | 100.0% | 589.0ms → 200.2ms |   320 | 1.8ms → 0.6ms | 36.6ms → 11.5ms | `python / thread 399 (python)` |

##### `aten::fill_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -64.9% | -382.82ms | 100.0% | 590.3ms → 207.4ms |   205 | 2.9ms → 1.0ms | 36.6ms → 11.5ms | `python / thread 399 (python)` |

##### `aten::zeros`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Thread                         |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | ------------------------------ |
| -65.4% | -364.06ms | 100.0% | 556.6ms → 192.5ms |   190 | 2.9ms → 1.0ms | 36.7ms → 11.6ms | `python / thread 399 (python)` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `aten::sum`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                                              |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | --------------------------------------------------- |
|  +5.4% | +0.56ms | 100.0% | 10.4ms → 11.0ms |     5 | 2.1ms → 2.2ms | 3.9ms → 7.7ms | `autograd::engine::evaluate_function: AddBackward0` |

##### `Optimizer.step#AdamW.step`

| Change |   Delta |      % |          Time | Count |            Mean |             Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | --------------: | --------------: | -------------- |
| -71.0% | -6.206s | 100.0% | 8.74s → 2.53s |     5 | 1.75s → 506.2ms | 2.17s → 980.0ms | `ProfilerStep` |

##### `aten::mm`

| Change |   Delta |             % |           Time | Count |            Mean |               Max | Parent         |
| -----: | ------: | ------------: | -------------: | ----: | --------------: | ----------------: | -------------- |
| -27.2% | -3.411s | 81.8% → 84.1% | 12.56s → 9.14s |   490 | 25.6ms → 18.7ms | 419.8ms → 409.0ms | `MmBackward0`  |
| -38.2% | -1.063s | 18.2% → 15.9% |  2.79s → 1.72s |   245 |  11.4ms → 7.0ms |  131.6ms → 56.9ms | `aten::matmul` |

##### `autograd::engine::evaluate_function: MmBackward0`

| Change |   Delta |      % |           Time | Count |            Mean |               Max | Parent         |
| -----: | ------: | -----: | -------------: | ----: | --------------: | ----------------: | -------------- |
| -27.6% | -3.508s | 100.0% | 12.72s → 9.22s |   245 | 51.9ms → 37.6ms | 723.8ms → 680.9ms | `ProfilerStep` |

##### `MmBackward0`

| Change |   Delta |      % |           Time | Count |            Mean |               Max | Parent                                             |
| -----: | ------: | -----: | -------------: | ----: | --------------: | ----------------: | -------------------------------------------------- |
| -27.2% | -3.431s | 100.0% | 12.61s → 9.17s |   245 | 51.5ms → 37.4ms | 714.4ms → 680.1ms | `autograd::engine::evaluate_function: MmBackward0` |

##### `aten::mul_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | --------------------------- |
| -80.6% | -2.004s | 100.0% | 2.49s → 482.9ms |   625 | 4.0ms → 0.8ms | 49.1ms → 16.6ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent                      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | --------------------------- |
| -77.6% | -1.480s | 100.0% | 1.91s → 428.1ms |   375 | 5.1ms → 1.1ms | 83.7ms → 17.2ms | `Optimizer.step#AdamW.step` |

##### `aten::linear`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | -------------- |
| -38.6% | -1.096s | 100.0% | 2.84s → 1.74s |   245 | 11.6ms → 7.1ms | 131.8ms → 57.0ms | `ProfilerStep` |

##### `aten::matmul`

| Change |   Delta |      % |          Time | Count |           Mean |              Max | Parent         |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ---------------: | -------------- |
| -38.5% | -1.087s | 100.0% | 2.82s → 1.74s |   245 | 11.5ms → 7.1ms | 131.7ms → 56.9ms | `aten::linear` |

##### `aten::addcdiv_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -69.4% | -622.04ms | 100.0% | 896.8ms → 274.8ms |   375 | 2.4ms → 0.7ms | 44.8ms → 11.9ms | `Optimizer.step#AdamW.step` |

##### `aten::sqrt`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -64.8% | -509.96ms | 100.0% | 787.5ms → 277.5ms |   375 | 2.1ms → 0.7ms | 36.2ms → 12.7ms | `Optimizer.step#AdamW.step` |

##### `aten::div`

| Change |     Delta |      % |              Time | Count |          Mean |            Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | -------------: | --------------------------- |
| -69.2% | -500.15ms | 100.0% | 722.7ms → 222.5ms |   375 | 1.9ms → 0.6ms | 33.2ms → 6.5ms | `Optimizer.step#AdamW.step` |

##### `aten::addcmul_`

| Change |     Delta |      % |              Time | Count |          Mean |             Max | Parent                      |
| -----: | --------: | -----: | ----------------: | ----: | ------------: | --------------: | --------------------------- |
| -64.2% | -494.47ms | 100.0% | 770.0ms → 275.5ms |   375 | 2.1ms → 0.7ms | 28.8ms → 13.4ms | `Optimizer.step#AdamW.step` |

##### `aten::add_`

| Change |     Delta |             % |              Time | Count |          Mean |             Max | Parent                                                          |
| -----: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | --------------------------------------------------------------- |
| -45.4% | -369.56ms | 80.9% → 76.4% | 813.1ms → 443.6ms |   750 | 1.1ms → 0.6ms | 40.9ms → 29.6ms | `Optimizer.step#AdamW.step`                                     |
| -28.8% |  -55.32ms | 19.1% → 23.6% | 192.1ms → 136.8ms |   120 | 1.6ms → 1.1ms | 11.5ms → 19.2ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Parent         |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | -------------- |
| -54.4% | -421.02ms | 100.0% | 773.8ms → 352.8ms |    60 | 12.9ms → 5.9ms | 31.5ms → 21.0ms | `ProfilerStep` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Parent                                                                               |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | ------------------------------------------------------------------------------------ |
| -53.8% | -400.13ms | 100.0% | 744.4ms → 344.3ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

| Change |     Delta |      % |              Time | Count |           Mean |             Max | Parent                                          |
| -----: | --------: | -----: | ----------------: | ----: | -------------: | --------------: | ----------------------------------------------- |
| -53.7% | -399.27ms | 100.0% | 742.9ms → 343.7ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::zero_`

| Change |     Delta |             % |              Time | Count |          Mean |             Max | Parent                             |
| -----: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | ---------------------------------- |
| -65.3% | -355.88ms | 92.5% → 94.3% | 544.6ms → 188.8ms |   190 | 2.9ms → 1.0ms | 36.6ms → 11.5ms | `aten::zeros`                      |
| -74.4% |  -32.39ms |   7.4% → 5.6% |   43.6ms → 11.2ms |     5 | 8.7ms → 2.2ms |  13.3ms → 5.0ms | `aten::nll_loss_backward`          |
| -69.4% |   -0.55ms |          0.1% |     0.8ms → 0.2ms |   125 | 6.3µs → 1.9µs |  36.8µs → 5.5µs | `aten::native_layer_norm_backward` |

##### `aten::fill_`

|  Change |     Delta |             % |              Time | Count |          Mean |             Max | Parent            |
| ------: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | ----------------- |
|  -66.1% | -387.21ms | 99.3% → 95.8% | 585.9ms → 198.7ms |   195 | 3.0ms → 1.0ms | 36.6ms → 11.5ms | `aten::zero_`     |
| +101.1% |   +4.41ms |   0.7% → 4.2% |     4.4ms → 8.8ms |     5 | 0.9ms → 1.8ms |   1.4ms → 7.2ms | `aten::sum`       |
|  -67.3% |  -17.26µs |         <0.1% |    25.6µs → 8.4µs |     5 | 5.1µs → 1.7µs |  11.5µs → 1.8µs | `aten::ones_like` |

##### `aten::zeros`

| Change |     Delta |             % |              Time | Count |           Mean |             Max | Parent                                                       |
| -----: | --------: | ------------: | ----------------: | ----: | -------------: | --------------: | ------------------------------------------------------------ |
| -60.6% | -242.10ms | 71.8% → 81.9% | 399.8ms → 157.7ms |   180 |  2.2ms → 0.9ms |  10.8ms → 8.2ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |
| -77.8% | -121.97ms | 28.2% → 18.1% |  156.8ms → 34.8ms |    10 | 15.7ms → 3.5ms | 36.7ms → 11.6ms | `aten::embedding_dense_backward`                             |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `aten::sum`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Child         |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------- |
| +101.1% | +4.41ms | 42.0% → 80.1% | 4.4ms → 8.8ms |     5 | 0.9ms → 1.8ms | 1.4ms → 7.2ms | `aten::fill_` |

##### `ProfilerStep`

| Change |     Delta |             % |              Time | Count |            Mean |               Max | Child                                                                                |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | ----------------: | ------------------------------------------------------------------------------------ |
| -71.0% |   -6.206s | 30.6% → 16.2% |     8.74s → 2.53s |     5 | 1.75s → 506.2ms |   2.17s → 980.0ms | `Optimizer.step#AdamW.step`                                                          |
| -27.6% |   -3.508s | 44.5% → 59.0% |    12.72s → 9.22s |   245 | 51.9ms → 37.6ms | 723.8ms → 680.9ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| -38.6% |   -1.096s |  9.9% → 11.2% |     2.84s → 1.74s |   245 |  11.6ms → 7.1ms |  131.8ms → 57.0ms | `aten::linear`                                                                       |
| -54.4% | -421.02ms |   2.7% → 2.3% | 773.8ms → 352.8ms |    60 |  12.9ms → 5.9ms |   31.5ms → 21.0ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |
| -74.7% | -360.70ms |   1.7% → 0.8% | 482.9ms → 122.2ms |    10 | 48.3ms → 12.2ms |  112.7ms → 26.8ms | `autograd::engine::evaluate_function: EmbeddingBackward0`                            |

##### `Optimizer.step#AdamW.step`

| Change |     Delta |             % |              Time | Count |          Mean |             Max | Child            |
| -----: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | ---------------- |
| -80.6% |   -2.004s | 28.5% → 19.1% |   2.49s → 482.9ms |   625 | 4.0ms → 0.8ms | 49.1ms → 16.6ms | `aten::mul_`     |
| -77.6% |   -1.480s | 21.8% → 16.9% |   1.91s → 428.1ms |   375 | 5.1ms → 1.1ms | 83.7ms → 17.2ms | `aten::lerp_`    |
| -69.4% | -622.04ms | 10.3% → 10.9% | 896.8ms → 274.8ms |   375 | 2.4ms → 0.7ms | 44.8ms → 11.9ms | `aten::addcdiv_` |
| -64.8% | -509.96ms |  9.0% → 11.0% | 787.5ms → 277.5ms |   375 | 2.1ms → 0.7ms | 36.2ms → 12.7ms | `aten::sqrt`     |
| -69.2% | -500.15ms |   8.3% → 8.8% | 722.7ms → 222.5ms |   375 | 1.9ms → 0.6ms |  33.2ms → 6.5ms | `aten::div`      |

##### `aten::mm`

| Change |   Delta |     % |          Time | Count |          Mean |            Max | Child                |
| -----: | ------: | ----: | ------------: | ----: | ------------: | -------------: | -------------------- |
| -55.3% | -0.94ms | <0.1% | 1.7ms → 0.8ms | 1,715 | 1.0µs → 0.4µs | 0.4ms → 38.7µs | `aten::resolve_conj` |

##### `autograd::engine::evaluate_function: MmBackward0`

| Change |   Delta |             % |           Time | Count |            Mean |               Max | Child         |
| -----: | ------: | ------------: | -------------: | ----: | --------------: | ----------------: | ------------- |
| -27.2% | -3.431s | 99.1% → 99.6% | 12.61s → 9.17s |   245 | 51.5ms → 37.4ms | 714.4ms → 680.1ms | `MmBackward0` |

##### `MmBackward0`

| Change |   Delta |             % |            Time | Count |            Mean |               Max | Child      |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | ----------------: | ---------- |
| -27.2% | -3.411s | 99.6% → 99.7% |  12.56s → 9.14s |   490 | 25.6ms → 18.7ms | 419.8ms → 409.0ms | `aten::mm` |
| -41.0% | -8.88ms |   0.2% → 0.1% | 21.7ms → 12.8ms |   735 | 29.5µs → 17.4µs |     2.3ms → 1.4ms | `aten::t`  |

##### `aten::mul_`

| Change |   Delta |           % |           Time | Count |            Mean |           Max | Child      |
| -----: | ------: | ----------: | -------------: | ----: | --------------: | ------------: | ---------- |
| -52.3% | -9.90ms | 0.8% → 1.9% | 18.9ms → 9.0ms |   625 | 30.3µs → 14.4µs | 3.0ms → 0.6ms | `aten::to` |

##### `aten::linear`

| Change |   Delta |             % |           Time | Count |            Mean |              Max | Child          |
| -----: | ------: | ------------: | -------------: | ----: | --------------: | ---------------: | -------------- |
| -38.5% | -1.087s | 99.5% → 99.7% |  2.82s → 1.74s |   245 |  11.5ms → 7.1ms | 131.7ms → 56.9ms | `aten::matmul` |
| -60.1% | -6.13ms |   0.4% → 0.2% | 10.2ms → 4.1ms |   245 | 41.6µs → 16.6µs |    2.0ms → 0.1ms | `aten::t`      |

##### `aten::matmul`

| Change |   Delta |             % |          Time | Count |            Mean |              Max | Child                |
| -----: | ------: | ------------: | ------------: | ----: | --------------: | ---------------: | -------------------- |
| -38.2% | -1.063s | 98.6% → 99.2% | 2.79s → 1.72s |   245 |  11.4ms → 7.0ms | 131.6ms → 56.9ms | `aten::mm`           |
| -75.7% | -5.40ms |   0.3% → 0.1% | 7.1ms → 1.7ms |   245 |  29.1µs → 7.1µs |    1.7ms → 0.2ms | `aten::reshape`      |
| -57.0% | -4.22ms |   0.3% → 0.2% | 7.4ms → 3.2ms |   245 | 30.2µs → 13.0µs |    1.6ms → 0.1ms | `aten::_unsafe_view` |

##### `aten::div`

| Change |    Delta |           % |           Time | Count |           Mean |           Max | Child      |
| -----: | -------: | ----------: | -------------: | ----: | -------------: | ------------: | ---------- |
| -66.3% | -13.42ms | 2.8% → 3.1% | 20.3ms → 6.8ms |   375 | 0.1ms → 18.2µs | 6.3ms → 0.1ms | `aten::to` |

##### `aten::add_`

| Change |    Delta |           % |            Time | Count |            Mean |           Max | Child      |
| -----: | -------: | ----------: | --------------: | ----: | --------------: | ------------: | ---------- |
| -48.1% | -11.66ms | 2.4% → 2.2% | 24.2ms → 12.6ms |   750 | 32.3µs → 16.7µs | 2.4ms → 0.7ms | `aten::to` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |             % |              Time | Count |           Mean |             Max | Child                                           |
| -----: | --------: | ------------: | ----------------: | ----: | -------------: | --------------: | ----------------------------------------------- |
| -53.8% | -400.13ms | 96.2% → 97.6% | 744.4ms → 344.3ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

| Change |     Delta |     % |              Time | Count |           Mean |             Max | Child                                                        |
| -----: | --------: | ----: | ----------------: | ----: | -------------: | --------------: | ------------------------------------------------------------ |
| -53.7% | -399.27ms | 99.8% | 742.9ms → 343.7ms |    60 | 12.4ms → 5.7ms | 30.8ms → 20.9ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

| Change |     Delta |             % |              Time | Count |           Mean |            Max | Child             |
| -----: | --------: | ------------: | ----------------: | ----: | -------------: | -------------: | ----------------- |
| -60.6% | -242.10ms | 53.8% → 45.9% | 399.8ms → 157.7ms |   180 |  2.2ms → 0.9ms | 10.8ms → 8.2ms | `aten::zeros`     |
| -53.8% |   -2.00ms |          0.5% |     3.7ms → 1.7ms |   540 |  6.9µs → 3.2µs |  0.4ms → 0.1ms | `aten::transpose` |
| -81.2% |   -1.79ms |   0.3% → 0.1% |     2.2ms → 0.4ms |   180 | 12.3µs → 2.3µs | 0.6ms → 16.9µs | `aten::empty`     |

##### `aten::zero_`

| Change |     Delta |             % |              Time | Count |          Mean |             Max | Child         |
| -----: | --------: | ------------: | ----------------: | ----: | ------------: | --------------: | ------------- |
| -66.1% | -387.21ms | 99.5% → 99.2% | 585.9ms → 198.7ms |   195 | 3.0ms → 1.0ms | 36.6ms → 11.5ms | `aten::fill_` |

##### `aten::zeros`

| Change |     Delta |             % |              Time | Count |            Mean |             Max | Child         |
| -----: | --------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------- |
| -65.3% | -355.88ms | 97.9% → 98.1% | 544.6ms → 188.8ms |   190 |   2.9ms → 1.0ms | 36.6ms → 11.5ms | `aten::zero_` |
| -73.9% |   -6.55ms |   1.6% → 1.2% |     8.9ms → 2.3ms |   190 | 46.7µs → 12.2µs |   0.9ms → 0.1ms | `aten::empty` |

### Count

No thread span differed in occurrences recorded.

## Most frequent instants

### Count

No instant differed in occurrences recorded.
