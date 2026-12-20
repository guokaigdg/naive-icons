import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SecurityCameraIcon = defineComponent({
  name: 'SecurityCameraIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 10 H17', stroke: '#264653', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('path', { d: 'M13 10 V16', stroke: '#264653', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('rect', { x: '13', y: '17', width: '26', height: '12', rx: '5', fill: '#264653', transform: 'rotate(12 26 23)' }));
      children.push(h('circle', { cx: '36', cy: '26', r: '5.5', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '36', cy: '26', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '26', r: '1.3', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '19', cy: '21', r: '1.1', fill: '#E76F51', stroke: 'none' }));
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

export default SecurityCameraIcon;
