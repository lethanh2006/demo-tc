import useInitModel from '@/hooks/useInitModel';

export default () => {
  const objInit = useInitModel<QuyTaiChinh.Record>('quy');

  return {
    ...objInit,
  };
};
