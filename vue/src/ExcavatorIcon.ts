import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ExcavatorIcon = defineComponent({
  name: 'ExcavatorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M27 25L20 9L8 17V26', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M21 31L27 12H37L41 31Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M30 17H34L36 24H28Z', fill: '#264653' }));
      children.push(h('path', { d: 'M7 22Q2 33 17 30L11 23Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '15', y: '31', width: '27', height: '10', rx: '5', fill: '#264653' }));
      children.push(h('path', { d: 'M22 36H35', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default ExcavatorIcon;
