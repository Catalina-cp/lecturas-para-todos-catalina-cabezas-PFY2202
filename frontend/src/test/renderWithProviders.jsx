import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../store';

/**
 * Renderiza un componente con un store de Redux nuevo y un router en memoria.
 * `route` es la ruta inicial (por ejemplo '/libros/Novela').
 */
export function renderWithProviders(ui, { route = '/' } = {}) {
  const store = createAppStore();
  const Wrapper = ({ children }) => (
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    </Provider>
  );
  return { store, ...render(ui, { wrapper: Wrapper }) };
}
