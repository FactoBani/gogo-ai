declare module "@tanstack/react-query" {
  export class QueryClient {
    constructor(config?: any)
  }
  export function QueryClientProvider(props: { client: QueryClient; children: React.ReactNode }): JSX.Element
}

declare module "recharts" {
  const AreaChart: React.FC<any>
  const Area: React.FC<any>
  const XAxis: React.FC<any>
  const YAxis: React.FC<any>
  const CartesianGrid: React.FC<any>
  const Tooltip: React.FC<any>
  const ResponsiveContainer: React.FC<any>
  export { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer }
}

declare module "cmdk" {
  const Command: React.ForwardRefExoticComponent<any> & {
    Input: React.ForwardRefExoticComponent<any>
    List: React.ForwardRefExoticComponent<any>
    Item: React.ForwardRefExoticComponent<any>
    Group: React.ForwardRefExoticComponent<any>
    Separator: React.ForwardRefExoticComponent<any>
    Empty: React.ForwardRefExoticComponent<any>
    Dialog: React.ForwardRefExoticComponent<any>
    Loading: React.ForwardRefExoticComponent<any>
    Root: React.ForwardRefExoticComponent<any>
  }
  export { Command }
  export const CommandInput: React.ForwardRefExoticComponent<any>
  export const CommandList: React.ForwardRefExoticComponent<any>
  export const CommandEmpty: React.ForwardRefExoticComponent<any>
  export const CommandGroup: React.ForwardRefExoticComponent<any>
  export const CommandItem: React.ForwardRefExoticComponent<any>
  export const CommandSeparator: React.ForwardRefExoticComponent<any>
}

declare module "react-day-picker" {
  const DayPicker: React.FC<any>
  export default DayPicker
}