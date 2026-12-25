import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SolarPanelIcon = defineComponent({
  name: 'SolarPanelIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '14', cy: '14', r: '7.5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M25 9L28 6M6 25L8 23', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 31V40M34 31V40', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M6 35L15 18H41L35 35Z', fill: '#264653' }));
      children.push(h('path', { d: 'M13 26H36M23 20L17 33M32 20L27 33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default SolarPanelIcon;
