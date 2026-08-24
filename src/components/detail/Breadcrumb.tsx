import {
  Breadcrumb as BreadcrumbRoot,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

interface BreadcrumbProps {
  groupName: string;
  endpointName: string;
}

export function Breadcrumb({ groupName, endpointName }: BreadcrumbProps) {
  return (
    <BreadcrumbRoot className="mb-4">
      <BreadcrumbList className="gap-2 text-[12.5px] text-text-fainter">
        <BreadcrumbItem>{groupName}</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-text-muted">{endpointName}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbRoot>
  );
}
