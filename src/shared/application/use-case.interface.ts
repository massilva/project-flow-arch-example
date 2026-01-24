export interface UseCase<IN, OUT> {
  execute(param: IN): Promise<OUT>;
}
