import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SewingMachineIcon = defineComponent({
  name: 'SewingMachineIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8.4', y: '33.4', width: '31.4', height: '7.6', rx: '3.2', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M30.4 33.4 V 19.4 C 30.4 16.4 32.4 14.4 35.4 14.4 C 37 14.4 38.2 15.6 38.2 17.2 V 33.4 Z', fill: '#264653' }));
      children.push(h('path', { d: 'M12.6 18.4 C 12.6 16.2 14.2 14.6 16.4 14.6 H 34.4 V 21.4 H 17.4 V 26', fill: 'none', stroke: '#264653', 'stroke-width': sw(6), 'stroke-linecap': 'round' }));
      children.push(h('circle', { cx: '34.6', cy: '26.4', r: '3.6', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '34.6', cy: '26.4', r: '1.4', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M14.4 26.8 V 32.6', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.8), fill: 'none' }));
      children.push(h('path', { d: 'M10.4 32.6 C 14 31.6 18 31.4 22.6 32.2', stroke: '#F4A6A4', 'stroke-width': sw(3.6), fill: 'none' }));
      children.push(h('path', { d: 'M12 35.4 C 16 34.6 20 34.6 23.6 35.2', stroke: '#FAEDCD', 'stroke-width': sw(1.6), fill: 'none' }));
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

export default SewingMachineIcon;
