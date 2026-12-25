import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DragonflyIcon = defineComponent({
  name: 'DragonflyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 21C0 24 1 9 12 13Q18 15 24 21C48 24 47 9 36 13Q30 15 24 21Z', fill: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 21C14 20 1 29 10 32Q17 33 24 21Q31 33 38 32C47 29 34 20 24 21Z', fill: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 18H28L26 39Q24 46 22 39Z', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '11', r: '5', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M23 25H25M23 31H25', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default DragonflyIcon;
