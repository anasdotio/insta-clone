import { QueryClientProvider } from "@tanstack/react-query";
import AppRoutes from "./AppRoutes";
import { queryClient } from "./queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRoutes />
    </QueryClientProvider>
  );
}

export default App;
