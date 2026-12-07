// src/components/BaseComponent.ts

/**
 * Clase base tipada para componentes de interfaz reutilizables.
 * Separa el renderizado declarativo del montaje y enlace de eventos DOM.
 */
export abstract class BaseComponent<TProps = Record<string, never>> {
  protected readonly props: TProps;
  protected element: HTMLElement | null = null;

  constructor(props: TProps) {
    this.props = props;
  }

  /**
   * Devuelve el marcado HTML raíz del componente (debe tener un único nodo raíz).
   */
  public abstract render(): string;

  /**
   * Monta el componente dentro de un contenedor DOM (elemento o selector/ID).
   */
  public mount(
    target: HTMLElement | string,
    position: InsertPosition = 'beforeend'
  ): HTMLElement | null {
    const container =
      typeof target === 'string'
        ? document.getElementById(target) ?? document.querySelector<HTMLElement>(target)
        : target;

    if (!container) {
      console.error(`[BaseComponent] Contenedor no encontrado:`, target);
      return null;
    }

    const template = document.createElement('template');
    template.innerHTML = this.render().trim();
    const rootNode = template.content.firstElementChild as HTMLElement | null;

    if (!rootNode) {
      console.error(`[BaseComponent] render() no devolvió un elemento HTML válido.`);
      return null;
    }

    this.element = rootNode;
    container.insertAdjacentElement(position, this.element);
    this.afterMount();

    return this.element;
  }

  /**
   * Ciclo de vida invocado inmediatamente después de insertar el elemento en el DOM.
   */
  protected afterMount(): void {
    // Sobrescribir en clases hijas para enlazar eventos o subcomponentes
  }

  /**
   * Desmonta el componente del DOM.
   */
  public destroy(): void {
    if (this.element) {
      this.element.remove();
      this.element = null;
    }
  }

  public getElement(): HTMLElement | null {
    return this.element;
  }
}
