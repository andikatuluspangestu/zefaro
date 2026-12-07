// Development only (opened with ?ui=kit when running `npm run dev`): every shared component in one
// place, to review the design in both themes at the real window sizes. Not part of the app.

import { toast } from "sonner";
import { Icon } from "@/components/icon";
import { IconAlert } from "@/components/icon-alert";
import { PageHeader } from "@/components/page-header";
import { StatusDot } from "@/components/status-dot";
import { SettingGroup, SettingRow } from "@/components/settings-layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTheme } from "@/theme";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </section>
  );
}

export function UiKit() {
  const { theme, setSetting } = useTheme();
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Component kit" description="Development only. Both themes, the real component set." />
        <Button variant="outline" onClick={() => setSetting(theme === "dark" ? "light" : "dark")}>
          <Icon name={theme === "dark" ? "sun" : "moon"} />
          {theme === "dark" ? "Light" : "Dark"}
        </Button>
      </div>

      <Block title="Buttons">
        <Button>Primary</Button>
        <Button variant="secondary">Tonal</Button>
        <Button variant="outline">Outlined</Button>
        <Button variant="ghost">Text</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
        <Button disabled>Disabled</Button>
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Settings">
          <Icon name="gear" />
        </Button>
        <Button>
          <Icon name="play" data-icon="inline-start" />
          With icon
        </Button>
      </Block>

      <Block title="Badges and status">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <span className="flex items-center gap-1.5 text-sm">
          <StatusDot status="running" /> Running
        </span>
        <span className="flex items-center gap-1.5 text-sm">
          <StatusDot status="starting" /> Starting
        </span>
        <span className="flex items-center gap-1.5 text-sm">
          <StatusDot status="stopped" /> Stopped
        </span>
      </Block>

      <Block title="Controls">
        <Switch defaultChecked aria-label="On" />
        <Switch aria-label="Off" />
        <Switch size="sm" defaultChecked aria-label="Small on" />
        <Checkbox defaultChecked aria-label="Checked" />
        <Checkbox aria-label="Unchecked" />
        <Input className="w-48" placeholder="Input" />
        <Input className="w-48" aria-invalid defaultValue="Invalid" />
        <Select defaultValue="b">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">PHP 8.3</SelectItem>
            <SelectItem value="b">PHP 8.4</SelectItem>
            <SelectItem value="c">PHP 8.5</SelectItem>
          </SelectContent>
        </Select>
        <Textarea className="w-64" rows={2} placeholder="Textarea" />
      </Block>

      <Block title="Tabs, menu, tooltip, dialog, toast">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Overview</TabsTrigger>
            <TabsTrigger value="b">Data</TabsTrigger>
            <TabsTrigger value="c">Logs</TabsTrigger>
          </TabsList>
        </Tabs>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Open in browser</DropdownMenuItem>
            <DropdownMenuItem>Open in terminal</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Info">
              <Icon name="circle-info" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>A tooltip</TooltipContent>
        </Tooltip>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Dialog</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Stop all services?</AlertDialogTitle>
              <AlertDialogDescription>nginx, PHP and the databases stop. Your sites go offline until you start them again.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Stop all</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button variant="outline" onClick={() => toast.success("Saved", { description: "nginx reloaded." })}>
          Toast
        </Button>
      </Block>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Card</CardTitle>
            <CardDescription>Tonal surface, a hairline, no shadow.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={60} />
            <div className="flex items-center gap-3">
              <Spinner /> <span className="text-sm text-muted-foreground">Downloading</span>
            </div>
            <Skeleton className="h-4 w-40" />
          </CardContent>
        </Card>
        <div className="space-y-3">
          <IconAlert icon="triangle-exclamation" className="border-warning/40 text-warning" title="One thing to check">
            The queue uses redis, but nothing processes it.
          </IconAlert>
          <Empty className="border">
            <EmptyHeader>
              <EmptyTitle>No sites yet</EmptyTitle>
              <EmptyDescription>Link a folder or make a new site.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>
      </div>

      <SettingGroup title="Setting group">
        <SettingRow icon="globe" title="Serve .test names" description="Zefaro answers every .test lookup itself.">
          <Switch defaultChecked aria-label="Serve" />
        </SettingRow>
        <SettingRow icon="lock" title="HTTPS" description="Certificates from the local authority.">
          <Switch aria-label="HTTPS" />
        </SettingRow>
      </SettingGroup>

      <Card className="py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4 text-xs tracking-wide uppercase">Version</TableHead>
              <TableHead className="text-xs tracking-wide uppercase">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="pl-4">PHP 8.4</TableCell>
              <TableCell>Active</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="pl-4">PHP 8.3</TableCell>
              <TableCell>Installed</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>

      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger>Generated file</AccordionTrigger>
          <AccordionContent>nginx.conf is written by Zefaro.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
