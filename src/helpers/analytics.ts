export const getAnalyticsMeasurementId = () => {
  const value = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  return value && /^G-[A-Z0-9]+$/i.test(value) ? value : undefined;
};
