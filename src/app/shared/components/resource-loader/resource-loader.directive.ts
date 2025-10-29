import {
  ComponentRef,
  Directive,
  effect, EmbeddedViewRef,
  inject,
  input, inputBinding,
  ResourceRef,
  TemplateRef,
  ViewContainerRef
} from '@angular/core';
import {ResourceLoaderLoading} from './resource-loader-loading/resource-loader-loading';
import {ResourceLoaderError} from './resource-loader-error/resource-loader-error';
import {NgxSkeletonLoaderConfigTheme} from 'ngx-skeleton-loader';

@Directive({
  selector: '[appResourceLoader]'
})
export class ResourceLoader<T> {
  readonly resource = input.required<ResourceRef<T>>({alias: 'appResourceLoader'});
  readonly loaderTheme = input<NgxSkeletonLoaderConfigTheme>({}, {alias: 'appResourceLoaderLoaderTheme'});
  readonly loaderCount = input<number>(1, {alias: 'appResourceLoaderLoaderCount'});

  private readonly templateRef = inject(TemplateRef<T>);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private renderedRef: ComponentRef<unknown> | EmbeddedViewRef<{data: Exclude<T, undefined>}>;

  constructor() {
    effect(() => {
      if (this.renderedRef) {
        this.renderedRef.destroy();
      }

      if (this.resource().isLoading()) {
        this.renderedRef = this.viewContainerRef.createComponent(ResourceLoaderLoading, {
          bindings: [
            inputBinding('loaderTheme', () => this.loaderTheme()),
            inputBinding('count', () => this.loaderCount()),
          ]
        });
        return;
      }

      if (this.resource().error()) {
        const rendererRef = this.viewContainerRef.createComponent(ResourceLoaderError);
        rendererRef.instance.retry.subscribe(() => this.resource().reload());
        this.renderedRef = rendererRef;
        return;
      }

      this.renderedRef = this.viewContainerRef.createEmbeddedView(this.templateRef, {data: this.resource().value()});
    });
  }

  static ngTemplateContextGuard<T>(dir: ResourceLoader<T>, ctx: unknown): ctx is {data: Exclude<T, undefined>} {
    return true
  };
}
