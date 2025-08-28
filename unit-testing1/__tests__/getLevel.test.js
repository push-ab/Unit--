jest.mock('../src/js/http.js');

import fetchData from '../src/js/http.js';
import getLevel from '../src/js/getLevel.js';

describe('getLevel Function with Mocking', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns level for successful response', () => {
    fetchData.mockReturnValue({ status: 'ok', level: 5 });
    
    const result = getLevel(123);
    
    expect(result).toBe('Ваш текущий уровень: 5');
    expect(fetchData).toHaveBeenCalledWith('https://server/user/123');
  });

  test('returns error message for failed response', () => {
    fetchData.mockReturnValue({ status: 'error' });
    
    const result = getLevel(456);
    
    expect(result).toBe('Информация об уровне временно недоступна');
    expect(fetchData).toHaveBeenCalledWith('https://server/user/456');
  });

  test('handles exception from fetchData', () => {
    fetchData.mockImplementation(() => {
      throw new Error('Network error');
    });
    
    const result = getLevel(789);
    
    expect(result).toBe('Информация об уровне временно недоступна');
  });
});