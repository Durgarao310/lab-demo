/**
 * AppDialog usage examples (reference only — not routed).
 *
 * @example Basic dialog with scrollable body
 * ```tsx
 * <AppDialog
 *   open={open}
 *   onOpenChange={setOpen}
 *   title="Create project"
 *   description="Enter project details below."
 *   size="lg"
 *   height="md"
 * >
 *   <ProjectForm />
 * </AppDialog>
 * ```
 *
 * @example Dialog with fixed footer actions
 * ```tsx
 * <AppDialog
 *   open={open}
 *   onOpenChange={setOpen}
 *   title="Delete camp"
 *   description="This action cannot be undone."
 *   size="sm"
 *   footer={
 *     <AppDialogActions
 *       cancelLabel="Cancel"
 *       confirmLabel="Delete"
 *       confirmVariant="destructive"
 *       onCancel={() => setOpen(false)}
 *       onConfirm={handleDelete}
 *     />
 *   }
 * >
 *   <p className="text-sm text-muted-foreground">
 *     Are you sure you want to delete this camp?
 *   </p>
 * </AppDialog>
 * ```
 *
 * @example Form submit via footer (footer stays fixed, body scrolls)
 * ```tsx
 * <AppDialog
 *   open={open}
 *   onOpenChange={setOpen}
 *   title="Add camp"
 *   size="lg"
 *   height="lg"
 *   footer={
 *     <AppDialogActions
 *       onCancel={() => setOpen(false)}
 *       confirmLabel="Add camp"
 *       confirmType="submit"
 *       confirmForm="add-camp-form"
 *     />
 *   }
 * >
 *   <form id="add-camp-form" onSubmit={handleSubmit}>
 *     ... long form fields ...
 *   </form>
 * </AppDialog>
 * ```
 *
 * @example Full-width dialog for large tables or previews
 * ```tsx
 * <AppDialog
 *   open={open}
 *   onOpenChange={setOpen}
 *   title="Camp audit report"
 *   size="full"
 *   height="full"
 * >
 *   <AuditReportTable />
 * </AppDialog>
 * ```
 */

export {}
