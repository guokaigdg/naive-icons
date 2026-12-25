import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScannerIcon = defineComponent({
  name: 'ScannerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 18L14 7H34L36 18Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '6', y: '16', width: '36', height: '17', rx: '5', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M11 26H37', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M15 26H33L36 41H12Z', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M20 31H26M19 36H30', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '35', cy: '21', r: '2', fill: '#E9C46A', stroke: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default ScannerIcon;
