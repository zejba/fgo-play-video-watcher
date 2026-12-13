import servantData from './servant_data';

export const servantDataMap = Object.fromEntries(
  servantData.servants.map((servant) => [servant.collectionNo, servant])
);
