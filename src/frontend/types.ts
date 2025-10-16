// this is used for our page functions
export type RouteEntry = {
    html: () => string;
    // we make this async to be sure we can run async code further down the line
    logic: async () => void;
  };
  
  // this is used by our router function
  export type Routes = Record<string, RouteEntry>;
  