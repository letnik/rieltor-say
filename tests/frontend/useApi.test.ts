import { renderHook } from '@testing-library/react';
import { useApi } from './useApi';

describe('useApi', () => {
  it('should be defined', () => {
    const { result } = renderHook(() => useApi(jest.fn()));
    expect(result.current).toBeDefined();
  });
  // Додайте тут реальні тести для логіки useApi
});
